export type AnimationPreset = "none" | "soft" | "premium";
export type AnimationDirection = "left" | "right" | "up" | "down";

export const animations = {
  /**
   * Glowny przelacznik animacji w calym starterze.
   * false = wszystkie sekcje renderuja sie normalnie, bez animacji.
   */
  enabled: true,

  /**
   * Preset animacji:
   * - none: bez animacji
   * - soft: delikatny wjazd i opacity
   * - premium: mocniejszy efekt, dluzsze przejscie
   */
  preset: "soft" as AnimationPreset,

  sections: {
    enabled: true,
    distance: 56,
    durationMs: 650,
    threshold: 0.18,
    once: true,
  },
};
