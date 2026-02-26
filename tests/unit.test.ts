import { describe, it, expect } from "vitest";
import { calculatePriority } from "../src/logic";
import fc from "fast-check";

describe("Unit Tests - Lógica SKC", () => {
  it("Debe calcular prioridad correctamente", () => {
    expect(calculatePriority(1)).toBe("Alta");
    expect(calculatePriority(10)).toBe("Baja");
  });

  it("Fuzz Testing - Resiliencia de datos", () => {
    fc.assert(
      fc.property(fc.integer(), (days) => {
        const result = calculatePriority(days);
        return typeof result === "string";
      }),
    );
  });
});
