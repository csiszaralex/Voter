# frontend

## 1.1.2

### Patch Changes

- 782f307: - Update dependencies to resolve all open Dependabot security alerts
  - Upgrade shadcn to v4 so it no longer pulls in vulnerable zod v3
- 6b49bd6: - Add testing packages and configs
  - Add testing files
- 2c96b7c: - Upgrade the toolchain to Node 26, pnpm 12, TypeScript 6 and ESLint 10
  - Upgrade the backend to NestJS 12 and the frontend to Vite 8 and Vitest 5
  - Fix raising a hand failing after the NestJS 12 upgrade, which started running the early-data guard on WebSocket messages

## 1.1.1

### Patch Changes

- 97e37c6: Separate main components from App.tsx
- d387a02: Add screen wake function for better UX

## 1.1.0

### Minor Changes

- 5b3cb9c: Add reconnection logic in all package and indicator for it

### Patch Changes

- Updated dependencies [5b3cb9c]
  - @repo/shared-types@1.0.0

## 1.0.9

### Patch Changes

- f04a7ab: Remove global keyboard handler for buttons and add it to button component
- adc2a54: Improve hand raise UI and add animation for hand raise for admins
- c50b189: Improve mobile view to hide other users
- 321c553: Add tooltip for buttons with keyboard shortcut

## 1.0.8

### Patch Changes

- 0cee9e2: Fix url handle in frontend to call backend

## 1.0.7

### Patch Changes

- d395318: Fix deploy phase in nginx and turbo env fixing

## 1.0.6

### Patch Changes

- 95e8770: Add ignore-scripts in Dockerfiles to not prepare husky in production builds

## 1.0.5

### Patch Changes

- 9fc82f9: fix deploy

## 1.0.4

### Patch Changes

- 524b54a: Try to fix action error

## 1.0.3

### Patch Changes

- 9912bae: Another try to fix actions

## 1.0.2

### Patch Changes

- 4cfe996: Try to fix actions

## 1.0.1

### Patch Changes

- 13ce570: Test action runner

## 1.0.0

### Major Changes

- bc13741: Implement all required funtionality and add versioning footer in login page

## 0.0.1

### Patch Changes

- 58caaee: Adds keyboard handler for buttons
