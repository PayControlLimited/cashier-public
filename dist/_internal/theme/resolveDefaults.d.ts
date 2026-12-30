export { deprecatedThemeTokens, legacyColourRoles, readThemeTokenVersion, isShadcnSemanticToken, isThemeCompatibilityInput, translateShadcnThemeVariables, translateThemeVariableReferences, resolvedPaletteRoles, shadcnSemanticTokens, } from './semanticTokens.js';
export { withLegacyForegroundValues } from './foregroundCompatibility.js';
export type { ShadcnSemanticToken } from './semanticTokens.js';
/** Resolve a configured theme as one local CSS recipe. Only omitted defaults
 * affected by authored inputs are materialised; explicit values are untouched.
 * Arbitrary ancestor/wrapper CSS retains native alias resolution semantics. */
export declare function resolveConfiguredThemeDefaults(authored: Readonly<Record<string, string | number>>, scope?: 'cashier' | 'document', themeTokenVersion?: 1 | 2, source?: 'variables' | 'stylesheet'): Record<string, string | number>;
export { applicationThemeVariables } from './applicationTheme.js';
