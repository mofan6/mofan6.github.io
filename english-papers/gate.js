import {rememberedDevice,rememberDevice,forgetDevice} from './device.js';
const form=document.querySelector('#access-form'),field=document.querySelector('#access-password'),button=document.querySelector('#unlock-button'),status=document.querySelector('#access-status');
const decode=value=>Uint8Array.from(atob(value),c=>c.charCodeAt(0));
const GATE_BUILD='a0dbcfbd1f2191e4';
clearTimeout(globalThis.__GATE_LOADING_TIMER__);delete globalThis.__GATE_LOADING_TIMER__;
field.disabled=true;button.disabled=true;document.querySelector('#show-password').disabled=true;
button.textContent='正在识别此设备…';status.textContent='';

// Retire only this app's obsolete entrance cache; learning data and device keys are untouched.
async function retireLegacyEntryCache(){
 if(!('serviceWorker' in navigator)||location.protocol==='file:')return false;
 try{
  const scope=new URL('./',location.href).href;
  const registrations=await deadline(navigator.serviceWorker.getRegistrations(),'缓存检查超时。',2000);
  const own=registrations.filter(registration=>registration.scope===scope);
  await Promise.all(own.map(registration=>deadline(registration.unregister(),'缓存更新超时。',2000)));
  if('caches' in globalThis)void caches.delete('paper-studio-encrypted-entry-v1').catch(()=>{});
  if(own.length&&navigator.serviceWorker.controller){const fresh=new URL('./update.html',location.href);fresh.searchParams.set('v',GATE_BUILD);fresh.hash=location.hash;location.replace(fresh.href);return true;}
 }catch{/* A browser storage failure must not prevent a live entrance from opening. */}
 return false;
}
const legacyCacheCleanup=retireLegacyEntryCache();

async function deadline(promise,message,milliseconds=20000){
 let timer;try{return await Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(message)),milliseconds);})]);}
 finally{clearTimeout(timer);}
}
document.querySelector('#show-password').addEventListener('click',e=>{field.type=field.type==='password'?'text':'password';e.currentTarget.textContent=field.type==='password'?'显示':'隐藏';e.currentTarget.setAttribute('aria-label',field.type==='password'?'显示密码':'隐藏密码');});
function enablePassword(){field.disabled=false;button.disabled=false;document.querySelector('#show-password').disabled=false;button.innerHTML='进入学习空间 <span>→</span>';}
async function unlock(material=null,automatic=false){
 button.disabled=true;field.disabled=true;status.textContent='';button.textContent=automatic?'正在自动进入…':'正在验证密码…';
 try{
  if(!globalThis.crypto?.subtle||!globalThis.DecompressionStream)throw Error('请使用较新版本的 Chrome、Edge 或 Safari 浏览器。');
  let vault;try{vault=JSON.parse(document.querySelector('#encrypted-page')?.textContent||'');}catch{throw Error('学习页面未加载完整，请刷新后重试。');}
  if(vault.version!==2||vault.iterations!==600000)throw Error('页面版本不匹配，请刷新后重试。');
  const encoder=new TextEncoder();
  material??=await deadline(crypto.subtle.importKey('raw',encoder.encode(field.value),'PBKDF2',false,['deriveKey']),'当前浏览器未能完成验证，请刷新后重试。');
  const key=await deadline(crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:vault.iterations,salt:decode(vault.salt)},material,{name:'AES-GCM',length:256},false,['decrypt']),'密码验证耗时过长，请稍后重试。');
  let plaintext;try{plaintext=await deadline(crypto.subtle.decrypt({name:'AES-GCM',iv:decode(vault.iv),additionalData:encoder.encode('paper-studio:online:v2')},key,decode(vault.data)),'页面解锁耗时过长，请稍后重试。');}
  catch(error){if(error.name==='OperationError'){if(automatic){try{await deadline(forgetDevice(),'设备存储暂时不可用。',3000);}catch{}}throw Error(automatic?'设备解锁凭据已失效，请重新输入访问密码。':'密码不正确，请重新输入。');}throw error;}
  button.textContent='正在打开学习空间…';
  const stream=new Blob([plaintext]).stream().pipeThrough(new DecompressionStream('gzip'));
  const payload=JSON.parse(await deadline(new Response(stream).text(),'页面打开耗时过长，请刷新后重试。'));
  if(!payload.html||!payload.config?.apiKey)throw Error('页面数据不完整，请联系站点维护者。');
  if(!automatic){try{await deadline(rememberDevice(material),'设备存储暂时不可用。',3000);}catch{}}
  try{sessionStorage.removeItem('paper-studio.require-password');}catch{}
  payload.config.forgetDevice=async()=>{try{await deadline(forgetDevice(),'设备存储暂时不可用。',3000);}catch{}};
  const resources=new Map();
  async function refreshStaleEntrance(signal){
   const url=new URL('./update.html',location.href);url.searchParams.set('recover',String(Date.now()));
   const response=await fetch(url.href,{signal,cache:'no-store'});if(!response.ok)return false;
   const html=await response.text(),build=html.match(/name="paper-build" content="([a-f0-9]{16})"/)?.[1];
   if(!build||build===GATE_BUILD||!html.includes('id="encrypted-page"'))return false;
   url.search='';url.searchParams.set('v',build);url.hash=location.hash;location.replace(url.href);return true;
  }
  payload.config.loadResource=id=>{
   if(!/^(paper-[\w-]+|dictionary-[a-z])$/.test(id))return Promise.reject(Error('资源标识无效。'));
   if(!resources.has(id))resources.set(id,(async()=>{
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
    try{let response=await fetch('./data/private/'+GATE_BUILD+'/'+id+'.json',{signal:controller.signal,cache:'no-store'});if(response.status===404){if(await refreshStaleEntrance(controller.signal))throw Error('正在更新资源版本并恢复当前试卷…');response=await fetch('./data/private/'+GATE_BUILD+'/'+id+'.json?retry='+Date.now(),{signal:controller.signal,cache:'no-store'});}if(!response.ok)throw Error('试卷资源暂未加载，请重试。');const record=await response.json();const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(record.iv),additionalData:encoder.encode('paper-studio:resource:'+id)},key,decode(record.data));return JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text());}
    finally{clearTimeout(timer);}
   })().catch(error=>{resources.delete(id);throw error;}));
   return resources.get(id);
  };
  field.value='';globalThis.__PAPER_STUDIO_CONFIG__=payload.config;
  document.open();document.write(payload.html);document.close();
 }catch(error){status.textContent=error.message||'暂时无法打开，请重试。';enablePassword();field.focus();field.select();}
 finally{if(button.isConnected)enablePassword();}
}
form.addEventListener('submit',async event=>{event.preventDefault();if(!button.disabled)await unlock();});
void(async()=>{
 let replacing=false;
 try{
  replacing=await legacyCacheCleanup;if(replacing)return;
  let requirePassword=false;try{requirePassword=sessionStorage.getItem('paper-studio.require-password')==='1';}catch{}
  const saved=requirePassword?null:await deadline(rememberedDevice(),'设备存储暂时不可用。',3000).catch(()=>null);
  if(saved){await unlock(saved,true);return;}
 }finally{if(!replacing&&button.isConnected)enablePassword();}
})();
