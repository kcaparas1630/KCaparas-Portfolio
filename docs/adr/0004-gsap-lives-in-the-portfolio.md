# GSAP lives in the portfolio, not in bottega-ui

The workbook home page drives its scroll motion with GSAP: the ink-line sweep, smooth scroll, letter-by-letter reveals and stroke drawing. GSAP is a dependency of the portfolio only. bottega-ui components the page needs, such as the ink-line reveal and the tab bar, expose their states through attributes and CSS custom properties, and the portfolio's motion layer drives those values. Timing comes from the transitions.dev motion tokens, which the portfolio owns in its global styles.

## Considered Options

- **Make GSAP a dependency of bottega-ui.** Rejected because every project that installs bottega-ui would pull a motion library it may not use, and bottega-ui's own motion is CSS-only today.
- **Write the scroll motion by hand without a library.** Rejected because smooth scroll, scroll-linked scrubbing and text splitting would be rebuilt and kept accessible by hand.

## Consequences

- A bottega-ui component never imports GSAP. It must render a complete, usable state with no script running.
- The motion layer loads after the hero renders and is skipped entirely under reduced motion.
- If a second project needs the same scroll motion, revisit moving a motion package next to bottega-ui, not into it.
