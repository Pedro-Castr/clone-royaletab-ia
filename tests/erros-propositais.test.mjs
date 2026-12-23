import { describe, expect, test, vi } from "vitest";

const variavelNaoUsada = "erro proposital";

describe("erros propositais", () => {
  test("usa um mock", () => {
    const mock = vi.fn();
    mock();

    expect(mock).toHaveBeenCalledOnce();
  });

  test("tem um expect que nunca é executado", () => {
    [].forEach((item) => {
      expect(item).toBe(true);
    });
  });
});
