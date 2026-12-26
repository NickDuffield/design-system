export interface Token {
  /** The custom property name, such as `--space-12`. */
  name: string;
  /** The value in the current theme, with any `var()` resolved. */
  value: string;
}

/** Finds the tokens on `:root` whose names start with a prefix, in stylesheet order. */
export function readTokens(...prefixes: string[]): Token[] {
  const names = new Set<string>();

  for (const sheet of document.styleSheets) {
    for (const rule of readRules(sheet)) {
      if (!(rule instanceof CSSStyleRule) || !rule.selectorText.includes(':root')) continue;
      for (const property of rule.style) {
        if (prefixes.some((prefix) => property.startsWith(prefix))) names.add(property);
      }
    }
  }

  const styles = getComputedStyle(document.documentElement);
  return [...names].map((name) => ({ name, value: styles.getPropertyValue(name).trim() }));
}

/** Browsers refuse to list the rules of stylesheets from other sites, so skip those. */
function readRules(sheet: CSSStyleSheet): Iterable<CSSRule> {
  try {
    return sheet.cssRules;
  } catch {
    return [];
  }
}
