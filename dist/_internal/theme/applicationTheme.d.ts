/** Default colour roles for PayControl products and unbranded checkout. */
export declare const payControlPalette: {
    readonly canvas: "light-dark(#FFFFFF, #0D0D0D)";
    readonly surface: "light-dark(#FAFAFA, #141414)";
    readonly neutral: "light-dark(#F2F2F2, #202020)";
    readonly hover: "light-dark(#ECECEC, #292929)";
    readonly text: "light-dark(#0D0D0D, #FAFAFA)";
    readonly supportingText: "light-dark(#595959, #AEAEAE)";
    readonly divider: "light-dark(#E3E3E3, #333333)";
    readonly controlBorder: "light-dark(#838383, #767676)";
    readonly action: "light-dark(#0D0D0D, #FAFAFA)";
    readonly actionText: "light-dark(#FFFFFF, #0D0D0D)";
    readonly brand: string;
    readonly brandForeground: "#0D0D0D";
    readonly selection: "light-dark(color-mix(in oklab, var(--pc-resolved-theme-background), var(--pc-color-brand) 22%), color-mix(in oklab, var(--pc-resolved-theme-background), var(--pc-color-brand) 13%))";
    readonly destructive: "light-dark(oklch(0.577 0.245 27.325), oklch(0.704 0.191 22.216))";
};
export declare const tailwindStatusAccents: {
    readonly success: {
        readonly light: "oklch(0.627 0.194 149.214)";
        readonly dark: "oklch(0.792 0.209 151.711)";
        readonly lightText: "oklch(0.145 0 0)";
        readonly darkText: "oklch(0.145 0 0)";
    };
    readonly warning: {
        readonly light: "oklch(0.769 0.188 70.08)";
        readonly dark: "oklch(0.828 0.189 84.429)";
        readonly lightText: "oklch(0.145 0 0)";
        readonly darkText: "oklch(0.145 0 0)";
    };
    readonly info: {
        readonly light: "oklch(0.546 0.245 262.881)";
        readonly dark: "oklch(0.707 0.165 254.624)";
        readonly lightText: "#fff";
        readonly darkText: "oklch(0.145 0 0)";
    };
    readonly unknown: {
        readonly light: "oklch(0.558 0.288 302.321)";
        readonly dark: "oklch(0.714 0.203 305.504)";
        readonly lightText: "#fff";
        readonly darkText: "oklch(0.145 0 0)";
    };
};
export declare const chartStrengths: readonly [1, 0.75, 0.5, 0.25, 0];
export declare function chartToneFallback(strength: number): string;
export declare const chartPalette: {
    [k: string]: string;
};
export declare const focusBorder: string;
export declare function relativeColour(modern: string, fallback: string): string;
export declare function rampColour(modern: string, fallback: string): string;
/** Shared authoring chrome, outside the independently scoped checkout. */
export declare const applicationThemeVariables: {
    readonly '--pc-radius-factor': "0";
    readonly '--pc-contrast-factor': "1";
    readonly '--pc-font-family': "\"Sora\", \"Sora Fallback\", ui-sans-serif, system-ui, sans-serif";
    readonly '--pc-resolved-theme-surface': "light-dark(#FAFAFA, #141414)";
    readonly '--pc-color-sidebar': "var(--pc-resolved-theme-surface)";
    readonly '--pc-resolved-theme-background': "light-dark(#FFFFFF, #0D0D0D)";
    readonly '--pc-resolved-theme-foreground': "light-dark(#0D0D0D, #FAFAFA)";
    readonly '--pc-resolved-theme-muted-foreground': "light-dark(#595959, #AEAEAE)";
    readonly '--pc-resolved-theme-supporting-background': "light-dark(#F2F2F2, #202020)";
    readonly '--pc-color-border': "light-dark(#E3E3E3, #333333)";
    readonly '--pc-color-input-focus-border': `var(--pc-color-ring, ${string})`;
    readonly '--pc-color-brand': string;
    readonly '--pc-color-brand-foreground': "#0D0D0D";
    readonly '--pc-resolved-theme-action-background': "light-dark(#0D0D0D, #FAFAFA)";
    readonly '--pc-resolved-theme-action-foreground': "light-dark(#FFFFFF, #0D0D0D)";
    readonly '--pc-color-input-checkbox-background-checked': "var(--pc-resolved-theme-action-background)";
    readonly '--pc-color-input-checkbox-icon': "var(--pc-resolved-theme-action-foreground)";
    readonly '--pc-color-workspace-shell-background': "var(--pc-resolved-theme-background)";
    readonly '--pc-login-rail-surface': "var(--pc-resolved-theme-background)";
    readonly '--pc-login-rail-text': "var(--pc-resolved-theme-foreground)";
};
