# Portfolio consistency pass

- The owner requested a single color portrait with the light background in both themes. The same optimized WebP and matching 160px avatar crop are used regardless of theme. The dark portrait and dark avatar were removed from the active tree. No CSS brightness, saturation or silhouette masks are applied.
- Navigation labels now match visible route names. Hover-only navigation advertises its click-to-pin behavior. Expanded menu height accounts for safe areas and keeps the theme control separate from shortcuts.
- Journal detail pages share the archive card and footer, with matching typography, navigation and article width.
- Browser tests verify exact asset sources, dimensions, theme changes, card fill, route names, and journal footer.
- Existing dependency audit failures and the reference server's HTTP 403 are separate from this UI pass; exact live visual parity has not been verified.
