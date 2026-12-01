import { zodResolver } from "@hookform/resolvers/zod";
import { expect, it } from "vitest";
import { z } from "zod";

it("validates and transforms form input with the Zod resolver", async () => {
  const resolve = zodResolver(z.object({ name: z.string().trim().min(1) }));
  const options = { fields: {}, shouldUseNativeValidation: false };

  await expect(
    resolve({ name: " Starter " }, undefined, options),
  ).resolves.toEqual({
    errors: {},
    values: { name: "Starter" },
  });
  await expect(
    resolve({ name: " " }, undefined, options),
  ).resolves.toMatchObject({
    errors: { name: { type: "too_small" } },
    values: {},
  });
});
