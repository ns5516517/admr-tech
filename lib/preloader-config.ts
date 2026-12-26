export type PreloaderVariant =
  | "curtain"
  | "wordmark"
  | "pixel"
  | "hairline"
  | "none";

export type PreloaderTheme = "dark" | "light";

export const PRELOADER_CONFIG: {
  /** Change this to "curtain" | "wordmark" | "pixel" | "hairline" | "none" to switch preloaders. */
  variant: PreloaderVariant;
  /** Surface theme for the curtain preloader ("dark" or "light"). */
  curtainTheme: PreloaderTheme;
  /** Keep true while testing so every refresh replays. Set to false for once per session. */
  showOnEveryLoad: boolean;
} = {
  variant: "curtain",
  curtainTheme: "dark",
  showOnEveryLoad: true,
};
