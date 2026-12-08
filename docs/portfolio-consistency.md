# Portfolio consistency pass

- Owner-supplied light and dark photographs replace the old hand-drawn mask. Full-resolution sources were converted to high-quality WebP, preserving the light cutout and dark monochrome pixels; only transparent padding was trimmed. The avatar is a separate 160px crop for each theme. Both main portraits fill their card with top-aligned cover framing. No CSS brightness, saturation or silhouette masks remain on the portraits.
- Navigation labels now match visible route names. Hover-only navigation advertises its click-to-pin behavior. Expanded menu height accounts for safe areas and keeps the theme control separate from shortcuts.
- Journal detail pages share the archive card and footer, with matching typography, navigation and article width.
- Browser tests verify exact asset sources, dimensions, theme changes, card fill, route names, and journal footer.
- Existing dependency audit failures and the reference server's HTTP 403 are separate from this UI pass; exact live visual parity has not been verified.
