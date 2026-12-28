import assert from "node:assert/strict";
import { test } from "node:test";
import { validateReservation } from "../lib/reservation.ts";
import { parseCart, summarizeCart } from "../lib/store.ts";
import { isValidPhone } from "../lib/ui.ts";

test("un panier stocké corrompu est nettoyé", () => {
  assert.deepEqual(parseCart(null), []);
  assert.deepEqual(parseCart("{oups"), []);
  assert.deepEqual(parseCart('{"id":"combo-solo"}'), []);
  assert.deepEqual(
    parseCart(JSON.stringify([null, { id: "inconnu", qty: 1 }, { id: "combo-solo", qty: 99, price: 1 }, { id: "combo-solo", qty: 1 }])),
    [{ id: "combo-solo", qty: 20 }],
  );
});

test("le total exclut les plats sans prix et le signale", () => {
  const summary = summarizeCart([{ id: "poulet-braise-quart", qty: 2 }, { id: "poulet-dg", qty: 1 }]);
  assert.match(summary.totalLabel, /^5\s000 FCFA$/);
  assert.equal(summary.count, 3);
  assert.equal(summary.hasUnpriced, true);
});

test("la réservation refuse le passé et les groupes de plus de 20", () => {
  const now = new Date(2026, 11, 28, 18, 0);
  const ok = { name: "Amina", phone: "+237 672 68 76 79", date: "2026-12-28", time: "19:30", people: "4" };
  assert.deepEqual(validateReservation(ok, now), {});
  assert.ok(validateReservation({ ...ok, time: "17:00" }, now).time);
  assert.ok(validateReservation({ ...ok, date: "2026-12-27" }, now).date);
  assert.ok(validateReservation({ ...ok, date: "2027-02-30" }, now).date);
  assert.ok(validateReservation({ ...ok, people: "21" }, now).people);
});

test("numéros de téléphone", () => {
  for (const v of ["672687679", "0672687679", "+237 672 68 76 79", "6 72 68 76 79"]) assert.ok(isValidPhone(v), v);
  for (const v of ["", "123", "abc672687679"]) assert.ok(!isValidPhone(v), v);
});
