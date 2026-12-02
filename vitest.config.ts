import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        // Temporal: Node ≥26 default; Node 24 (worker-verify) needs --harmony-temporal (not via NODE_OPTIONS)
        execArgv: ['--harmony-temporal'],
        include: ['test/**/*.test.ts'],
        passWithNoTests: true,
        coverage: {
            provider: 'v8',
            include: ['src/**/*.ts'],
            exclude: ['test/**'],
            thresholds: { lines: 20, functions: 15, branches: 10 },
        },
    },
});
