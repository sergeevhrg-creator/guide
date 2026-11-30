import assert from "node:assert/strict";
import test from "node:test";

import { TRAIL_FEES, formatFee, trailFeeNote } from "./trail-fees.ts";

test("trail fees follow Portaria 662/2026 from April 2027", () => {
  assert.equal(TRAIL_FEES["balcoes"]?.from2027, 15);
  assert.equal(TRAIL_FEES["caldeirao-verde"]?.from2027, 15);
  assert.equal(TRAIL_FEES["east-north"]?.from2027, 15);
  assert.equal(TRAIL_FEES["levada-25-fontes"]?.from2027, 18);
  assert.equal(TRAIL_FEES["pico-ruivo"]?.from2027, 18);
  assert.equal(TRAIL_FEES["sunrise"]?.from2027, 7.5);
});

test("fee notes are localized and absent for tours without trails", () => {
  assert.equal(formatFee(4.5, "ru"), "4,50 €");
  assert.equal(formatFee(15, "en"), "€15");
  assert.match(
    trailFeeNote("balcoes", "ru") ?? "",
    /^Сбор за тропу PR11: 4,50 € с человека.*С 1 апреля 2027 — 15 €\.$/,
  );
  assert.match(trailFeeNote("east-north", "en") ?? "", /^If we walk trail PR8: €4\.50/);
  assert.equal(trailFeeNote("funchal", "ru"), null);
});
