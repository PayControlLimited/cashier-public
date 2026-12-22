export declare const shadcnSemanticTokens: {
    readonly '--background': "--pc-color-background";
    readonly '--foreground': "--pc-color-foreground";
    readonly '--card': "--pc-color-card";
    readonly '--card-foreground': "--pc-color-card-foreground";
    readonly '--popover': "--pc-color-popover";
    readonly '--popover-foreground': "--pc-color-popover-foreground";
    readonly '--primary': "--pc-color-primary";
    readonly '--primary-foreground': "--pc-color-primary-foreground";
    readonly '--secondary': "--pc-color-secondary";
    readonly '--secondary-foreground': "--pc-color-secondary-foreground";
    readonly '--muted': "--pc-color-muted";
    readonly '--muted-foreground': "--pc-color-muted-foreground";
    readonly '--accent': "--pc-color-accent";
    readonly '--accent-foreground': "--pc-color-accent-foreground";
    readonly '--destructive': "--pc-color-destructive";
    readonly '--destructive-foreground': "--pc-color-destructive-foreground";
    readonly '--border': "--pc-color-border";
    readonly '--input': "--pc-color-input";
    readonly '--ring': "--pc-color-ring";
    readonly '--sidebar': "--pc-color-sidebar";
    readonly '--sidebar-foreground': "--pc-color-sidebar-foreground";
    readonly '--sidebar-primary': "--pc-color-sidebar-primary";
    readonly '--sidebar-primary-foreground': "--pc-color-sidebar-primary-foreground";
    readonly '--sidebar-accent': "--pc-color-sidebar-accent";
    readonly '--sidebar-accent-foreground': "--pc-color-sidebar-accent-foreground";
    readonly '--sidebar-border': "--pc-color-sidebar-border";
    readonly '--sidebar-ring': "--pc-color-sidebar-ring";
    readonly '--chart-1': "--pc-color-chart-1";
    readonly '--chart-2': "--pc-color-chart-2";
    readonly '--chart-3': "--pc-color-chart-3";
    readonly '--chart-4': "--pc-color-chart-4";
    readonly '--chart-5': "--pc-color-chart-5";
    readonly '--radius': "--pc-radius";
};
export declare const canonicalSemanticTokens: string[];
export declare const isCanonicalSemanticToken: (name: string) => boolean;
export type ShadcnSemanticToken = keyof typeof shadcnSemanticTokens;
export declare function isShadcnSemanticToken(name: string): name is ShadcnSemanticToken;
/** Canonical general roles win over legacy general roles. Granular component
 * inputs remain authoritative. Keep aliases live instead of freezing values.
 */
export declare function resolveSemanticThemeVariables(authored: Readonly<Record<string, string | number>>, roleReference?: (name: string) => string): Record<string, string | number>;
export declare const legacyColourRoles: Readonly<Record<string, string>>;
export declare const deprecatedThemeTokens: Readonly<Record<string, string>>;
export declare const resolvedPaletteRoles: {
    [k: string]: string;
};
export declare function withLegacyPaletteAliases(declarations: Readonly<Record<string, string>>): Record<string, string>;
export declare const isThemeCompatibilityInput: (name: string) => boolean;
/** Either foreground role identifies the current palette. A bare prefixed
 * primary or secondary still carries its historical meaning without other
 * evidence, since those names are shared by both palettes. */
export declare function readThemeTokenVersion(authored: Readonly<Record<string, unknown>>): 1 | 2;
export declare function translateThemeVariableReferences(value: string, themeTokenVersion: 1 | 2): string;
/** Translate aliases within their original declaration block. */
export declare function translateShadcnThemeVariables<T>(authored: Readonly<Record<string, T>>, themeTokenVersion?: 1 | 2): Record<string, T>;
export declare function resolveAuthoredSemanticThemeVariables(authored: Readonly<Record<string, string | number>>, themeTokenVersion?: 1 | 2): Record<string, string | number>;
/** These roles must not inherit from an unrelated merchant host document.
 * Authored declarations at or below the instance retain normal CSS precedence.
 */
export declare const semanticScopeReset: {
    [k: string]: string;
};
export declare const semanticUtilityFallbacks: Readonly<Record<string, string>>;
