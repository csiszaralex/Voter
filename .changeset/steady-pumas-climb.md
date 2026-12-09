---
"frontend": patch
"backend": patch
---

- Upgrade the toolchain to Node 26, pnpm 12, TypeScript 6 and ESLint 10
- Upgrade the backend to NestJS 12 and the frontend to Vite 8 and Vitest 5
- Fix raising a hand failing after the NestJS 12 upgrade, which started running the early-data guard on WebSocket messages
