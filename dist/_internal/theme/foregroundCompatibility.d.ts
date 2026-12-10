export declare const legacyForegroundTokens: Readonly<Record<string, string>>;
/** Accepted by Hosted Fields releases which predate the foreground names. */
export declare function withLegacyForegroundValues<T>(values: Readonly<Record<string, T>>): Record<string, T>;
