// Store a non-exportable PBKDF2 key, never the password or provider API key.
const DEVICE_DB='paper-studio-device-access-v1',DEVICE_STORE='keys',DEVICE_ID='current-browser';
function openDeviceDB(){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open(DEVICE_DB,1);
  request.onupgradeneeded=()=>request.result.createObjectStore(DEVICE_STORE);
  request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);
  request.onblocked=()=>reject(Error('设备存储暂时不可用。'));
 });
}
export async function rememberedDevice(){
 const db=await openDeviceDB();
 try{return await new Promise((resolve,reject)=>{const request=db.transaction(DEVICE_STORE).objectStore(DEVICE_STORE).get(DEVICE_ID);request.onsuccess=()=>resolve(request.result?.key||null);request.onerror=()=>reject(request.error);});}
 finally{db.close();}
}
export async function rememberDevice(key){
 if(key?.extractable!==false||key?.algorithm?.name!=='PBKDF2')throw Error('无效的设备解锁密钥。');
 const db=await openDeviceDB();
 try{return await new Promise((resolve,reject)=>{const transaction=db.transaction(DEVICE_STORE,'readwrite');transaction.objectStore(DEVICE_STORE).put({key,savedAt:Date.now()},DEVICE_ID);transaction.oncomplete=()=>resolve(true);transaction.onerror=()=>reject(transaction.error);transaction.onabort=()=>reject(transaction.error);});}
 finally{db.close();}
}
export async function forgetDevice(){
 const db=await openDeviceDB();
 try{return await new Promise((resolve,reject)=>{const transaction=db.transaction(DEVICE_STORE,'readwrite');transaction.objectStore(DEVICE_STORE).delete(DEVICE_ID);transaction.oncomplete=()=>resolve();transaction.onerror=()=>reject(transaction.error);});}
 finally{db.close();}
}
