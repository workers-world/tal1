# src/trace-to-point.ts

- TraceLike · interface · L25-L38 — interface TraceLike
- InvocationDataPoint · interface · L40-L44 — interface InvocationDataPoint
- clipBytes · function · L46-L53 — function clipBytes(value: string, maxBytes: number): string
- clipChars · function · L55-L58 — function clipChars(value: string, maxChars: number): string
- finiteNonNeg · function · L60-L65 — function finiteNonNeg(n: unknown): number
- pathPrefix · function · L67-L81 — function pathPrefix(url: string | undefined): string
- traceToPoint · function · L83-L102 — function traceToPoint(event: TraceLike): InvocationDataPoint | null
- recordInvocationSamples · function · L104-L123 — function recordInvocationSamples( dataset: InvocationSloDataset | undefined | null, events: readonly TraceLike[], ): void
