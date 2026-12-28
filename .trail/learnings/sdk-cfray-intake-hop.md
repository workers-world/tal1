# cfRay intake hop 需要 framework_sdk_worker >= 0.4.82

## Decided

tal1 只负责从 TraceItem 取出 `cf-ray` 并传入 `hop.cfRay`；写入 `payload.index.cfRay` 和 `intake.observability_ref` 由 SDK 负责。因此 CI 失败通过把 `framework_sdk_worker` 升到 0.4.82 修复。

## Watch out

- 0.4.81 及更早版本的 `buildOpsErrorIntake` 会丢弃 `hop.cfRay`，`buildObservabilityRefBlock` 也不输出 `cfRay`。
- 依赖 SDK 新行为的 tal1 改动，要等对应 SDK 版本发布并同步升级 `package.json` / `package-lock.json` 后再合入。
- `package-lock.json` 使用 4 空格缩进，本地 `npm install` 后需保持该格式。
