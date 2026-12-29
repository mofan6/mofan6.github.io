# 澄明量化 1.0.0 · MCP 连接

[官网](https://mofan6.github.io/LumenQuant/) · [授权下载](https://github.com/login?return_to=%2Fmofan6%2FLumenQuant%2Freleases%2Ftag%2Fv1.0.0) · [模拟结果](https://mofan6.github.io/LumenQuant/validation.html)

可选的本地助手连接，仅供研究与模拟。

## 1. 复制本机配置

打开「偏好设置 → 连接 Codex 等助手 · MCP」，点「测试 MCP 连接」。复制当前程序生成的配置，在可信的助手里保存后重连。服务名为 lumen_quant，使用 stdio，启动程序为当前 LumenQuant.exe 的完整路径，参数为 --mcp。

## 2. 确认版本和权限

先请助手调用 workspace_index，查看 version 是否为 1.0.0、当前模式、资料日期和运行状态。如果仍显示旧版本，检查配置中的路径并重启该连接。模型标识和历史账本保留原编号。

## 3. 从只读开始

只查历史报告时，使用 workspace_read，section 设为 quantReport。id 为 latest/guard 时按披露日重建，latestReceived/guard 只用当时有收件凭据的企业资料，latestLong/guard 为较长时期的历史风控模拟。三本账时间重叠。

> 先用 workspace_index 告诉我软件版本和数据日期。只读最近两本风控模拟账，比较期末金额、最大回撤和手续费，解释为什么结果会不同。不要刷新行情、训练模型或改动任何记录。

## 4. 保护个人数据

本地 MCP 无须外部模型密钥。助手提供方可能收到你允许它读取的资料。先了解客户端的数据处理方式，避免发送密钥、账户资料或完整工作区。更改自选、提醒和模拟记录前，要求助手单独征得同意。
