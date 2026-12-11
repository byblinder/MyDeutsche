import { describe, expect, it } from "vitest";
import { pickLocale } from "./messages";

describe("pickLocale", () => {
  it("uses English in German-speaking countries, whatever the browser language", () => {
    expect(pickLocale("es-ES,es;q=0.9", "DE")).toBe("en");
    expect(pickLocale("de-CH", "CH")).toBe("en");
    expect(pickLocale("de-AT", null)).toBe("en");
  });

  it("uses the browser language elsewhere when supported", () => {
    expect(pickLocale("es-ES,es;q=0.9", "ES")).toBe("es");
    expect(pickLocale("fr-FR,fr;q=0.8", null)).toBe("fr");
    expect(pickLocale("en;q=0.5,pt-BR;q=0.9", null)).toBe("pt");
  });

  it("falls back to English", () => {
    expect(pickLocale("ja-JP", "JP")).toBe("en");
    expect(pickLocale(null)).toBe("en");
  });
});
