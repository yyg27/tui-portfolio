// theme names in menu order; each theme's colours live in styles/variables.css
export const darkThemes = [
    "amber",
    "matrix",
    "dracula",
    "evangelion",
    "cyberpunk",
    "everforest",
    "nord",
    "fenerbahce",
    "peach",
    "layor",
    "skyrim",
    "skyrim-se",
    "catppuccin",
    "tokyonight",
    "rosepine",
    "kanagawa",
    "solarized",
    "redemption",
];
export const lightThemes = [
    "emerald",
    "coral",
    "royal",
    "gruvbox",
    "violet",
    "wine",
    "latte",
    "solarized-light",
    "dawn",
];
export const themes = [...darkThemes, ...lightThemes];
// a visitor without a saved theme gets one of these at random
export const randomThemes = [
    "amber",
    "matrix",
    "dracula",
    "evangelion",
    "cyberpunk",
    "everforest",
    "nord",
    "skyrim",
    "catppuccin",
    "tokyonight",
    "rosepine",
    "kanagawa",
];

