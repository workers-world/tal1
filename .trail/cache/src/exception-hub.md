# src/exception-hub.ts

- PlatformTransientReason · type · L18-L22 — type PlatformTransientReason = | 'container_unavailable' | 'container_max_instances' | 'durable_object_overloaded' | 'durable_object_account_load';
- TraceExceptionLike · interface · L24-L29 — interface TraceExceptionLike
- TraceErrorInfoLike · interface · L31-L35 — interface TraceErrorInfoLike
- TraceLogLike · interface · L37-L42 — interface TraceLogLike
- TraceExceptionEvent · interface · L44-L48 — interface TraceExceptionEvent extends TraceLike
- ExceptionLogPayload · interface · L50-L60 — interface ExceptionLogPayload
- ExceptionHubResult · interface · L62-L66 — interface ExceptionHubResult
- resolveTailHop · function · L69-L86 — function resolveTailHop(event: TraceExceptionEvent): { requestId?: string; note?: string }
- collectErrorInfo · function · L88-L109 — function collectErrorInfo(logs: TraceLogLike[] | null | undefined): TraceErrorInfoLike[]
- matchPlatformTransient · function · L111-L126 — function matchPlatformTransient(message: string): PlatformTransientReason | null
- classifyPlatformTransient · function · L132-L157 — function classifyPlatformTransient( exceptions: readonly TraceExceptionLike[], errorInfo: readonly TraceErrorInfoLike[] = [], ): PlatformTransientReason | null
- formatExceptionShort · function · L159-L163 — function formatExceptionShort(ex: TraceExceptionLike): string
- joinStacks · function · L165-L176 — function joinStacks(exceptions: TraceExceptionLike[]): string
- analyzeExceptionEvent · function · L179-L241 — function analyzeExceptionEvent(event: TraceExceptionEvent): ExceptionHubResult
- recordExceptionHub · function · L244-L268 — function recordExceptionHub( events: readonly TraceExceptionEvent[], env: IntakeEnv, ctx?: Pick<ExecutionContext, 'waitUntil'>, ): { logged: number; intakeSubmitted: number }
