# npm audit report

Ran `npm audit` and `npm audit fix` (without `--force`) in `backend` and `frontend`.

## Frontend
- Before: 0 vulnerabilities
- After: 0 vulnerabilities
- `npm audit --omit=dev`: 0 vulnerabilities

## Backend
- Before: 3 vulnerabilities (1 moderate, 2 critical)
- After: 3 vulnerabilities (1 moderate, 2 critical)
- `npm audit --omit=dev`: 0 vulnerabilities (production dependencies are clean)
- Remaining findings are all in dev-only test tooling: vitest 3.2.7, @vitest/mocker, tinypool
- `npm audit fix` made no changes because the only fix is vitest 4.1.12, a breaking change that requires `--force`. Not applied.

## Verification
- backend: `npm test` passes (58 tests, 5 files); no `build` script exists
- frontend: `npm run build` (tsc && vite build) passes; no `test` script exists

## Follow-up
Upgrade vitest to 4.x in a separate PR and verify the test suite still passes.
