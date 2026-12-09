# backend

## 1.2.1

### Patch Changes

- 782f307: - Update dependencies to resolve all open Dependabot security alerts
  - Upgrade shadcn to v4 so it no longer pulls in vulnerable zod v3
- 6b49bd6: - Add testing packages and configs
  - Add testing files
- 2c96b7c: - Upgrade the toolchain to Node 26, pnpm 12, TypeScript 6 and ESLint 10
  - Upgrade the backend to NestJS 12 and the frontend to Vite 8 and Vitest 5
  - Fix raising a hand failing after the NestJS 12 upgrade, which started running the early-data guard on WebSocket messages

## 1.2.0

### Minor Changes

- 5b3cb9c: Add reconnection logic in all package and indicator for it

### Patch Changes

- Updated dependencies [5b3cb9c]
  - @repo/shared-types@1.0.0

## 1.1.6

### Patch Changes

- 95e8770: Add ignore-scripts in Dockerfiles to not prepare husky in production builds

## 1.1.5

### Patch Changes

- 9fc82f9: fix deploy

## 1.1.4

### Patch Changes

- 524b54a: Try to fix action error

## 1.1.3

### Patch Changes

- 9912bae: Another try to fix actions

## 1.1.2

### Patch Changes

- 4cfe996: Try to fix actions

## 1.1.1

### Patch Changes

- 13ce570: Test action runner

## 1.1.0

### Minor Changes

- ec21ce4: Enable cors in backend

## 1.0.0

### Major Changes

- 1f29581: - Implement all websocket endpoint
  - Implement version getter endpoint
  - Adds role handles with roles decorator
