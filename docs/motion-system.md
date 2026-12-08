# Portfolio motion system

References: [Material duration and easing](https://m1.material.io/motion/duration-easing.html), [Atlassian motion](https://atlassian.design/foundations/motion), [web.dev high-performance CSS animations](https://web.dev/articles/animations-guide), [MDN View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using).

- Page transitions: native snapshot exit 90 ms and entry 180 ms in parallel. If navigation does not commit within an 80 ms preparation window, skip the snapshot and use the 180 ms entry when content arrives. No dependency upgrade. Browser history, modified clicks, anchors and unsupported browsers retain Next.js navigation and get an entry-only fallback where motion is allowed.
- Floating menu: 180 ms entrance, 110 ms exit; closing content is inert and removed after 110 ms. No transition delays. The shell reflows instantly, rather than animating height.
- Press 90 ms; hover/icon feedback 140 ms; color 160 ms.
- Prefer opacity and transform. Avoid animating layout dimensions, large blur and full-card filter.
- Respect reduced motion. Infinite marquee and availability signal are not finite entrance/exit animations.
- Animation durations are declared budgets, not a guarantee of network latency, compositor frame timing, or total load time. Browser regression tests inspect computed budgets, actual menu exit lifecycle, route navigation and reduced-motion behavior.
