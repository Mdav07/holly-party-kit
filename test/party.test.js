import assert from "node:assert/strict";
import test from "node:test";
import { cookiesNeeded, daysUntil, guestList, splitTables } from "../src/party.js";

test("three cookies for each guest", () => assert.equal(cookiesNeeded(12), 36));
test("the last table takes whoever is left", () => assert.deepEqual(splitTables(10, 4), [4, 4, 2]));
test("names are joined for reading", () => {
  assert.equal(guestList(["Ivy"]), "Ivy");
  assert.equal(guestList(["Ivy", "Noel", "Star"]), "Ivy, Noel and Star");
});
test("days until the party", () => assert.equal(daysUntil(new Date("2026-12-24"), new Date("2026-12-31")), 7));
