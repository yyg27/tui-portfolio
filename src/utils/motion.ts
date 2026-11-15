// search engine bots must see the real page at once, not the boot screen or a half-typed name
export const skipIntro =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    /bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent);
