import { describe, expect, it } from "vitest";
import { addDays, dateInPeriod, daysBetween, isLastDayOfYear } from "../../src/engine/dates";
import { possibleAges } from "../../src/engine/rules";

describe("addDays", () => {
  it.each([
    ["2027-01-31", 1, "2027-02-01"],
    ["2027-01-31", 30, "2027-03-02"], // non-leap February
    ["2028-01-31", 30, "2028-03-01"], // leap February
    ["2027-02-28", 1, "2027-03-01"],
    ["2028-02-28", 1, "2028-02-29"],
    ["2028-02-29", 365, "2029-02-28"],
    ["2026-12-31", 1, "2027-01-01"],
    ["2027-03-31", 30, "2027-04-30"],
    ["2027-04-30", 1, "2027-05-01"],
    ["2027-03-01", -1, "2027-02-28"],
    ["2028-03-01", -1, "2028-02-29"],
    ["2027-03-01", -60, "2026-12-31"],
    ["2027-01-01", -1, "2026-12-31"],
    ["2027-03-28", 7, "2027-04-04"], // across a DST change in many time zones
    ["2027-06-15", 0, "2027-06-15"],
  ])("%s %+d days = %s", (date, days, expected) => {
    expect(addDays(date, days)).toBe(expected);
  });

  it("rejects invalid input", () => {
    expect(() => addDays("2027-02-29", 1)).toThrow(/not a valid date/);
    expect(() => addDays("2027-2-1", 1)).toThrow(/not a valid date/);
    expect(() => addDays("2027-02-01", 1.5)).toThrow(/whole number/);
  });
});

describe("daysBetween", () => {
  it("counts signed whole days", () => {
    expect(daysBetween("2027-03-01", "2026-12-31")).toBe(-60);
    expect(daysBetween("2027-01-01", "2028-01-01")).toBe(365);
    expect(daysBetween("2028-01-01", "2029-01-01")).toBe(366);
    expect(daysBetween("2027-02-01", "2027-03-01")).toBe(28);
    expect(daysBetween("2028-02-01", "2028-03-01")).toBe(29);
  });

  it("round-trips with addDays", () => {
    for (const d of [-400, -31, -1, 0, 1, 29, 366]) expect(daysBetween("2027-01-31", addDays("2027-01-31", d))).toBe(d);
  });
});

describe("ages from a birth year", () => {
  it("is one of two ages unless the reference date is 31 December", () => {
    expect(possibleAges(1990, "2027-03-01")).toEqual([36, 37]);
    expect(possibleAges(1990, "2027-01-01")).toEqual([36, 37]);
    expect(possibleAges(1990, "2027-12-31")).toEqual([37]);
    expect(isLastDayOfYear("2027-12-31")).toBe(true);
  });

  it("is 0 or 1 for last year's births, 0 for this year's", () => {
    expect(possibleAges(2026, "2027-01-01")).toEqual([0, 1]);
    expect(possibleAges(2027, "2027-03-01")).toEqual([0]);
  });
});

describe("dateInPeriod", () => {
  it("finds the month-day inside the yearly period containing the base date", () => {
    expect(dateInPeriod("2027-03-10", "12-31", "09-01")).toBe("2026-12-31");
    expect(dateInPeriod("2026-10-01", "12-31", "09-01")).toBe("2026-12-31");
    expect(dateInPeriod("2026-09-01", "12-31", "09-01")).toBe("2026-12-31");
    expect(dateInPeriod("2026-08-31", "12-31", "09-01")).toBe("2025-12-31");
    expect(dateInPeriod("2027-03-10", "09-01", "09-01")).toBe("2026-09-01");
    expect(dateInPeriod("2027-03-10", "03-01", "09-01")).toBe("2027-03-01");
    expect(dateInPeriod("2027-03-10", "12-31")).toBe("2027-12-31");
    expect(dateInPeriod("2027-03-10", "12-31", "09-01", 1)).toBe("2027-12-31");
  });
  it("rejects 29 February and impossible dates", () => {
    expect(() => dateInPeriod("2027-03-10", "02-29")).toThrow(/month-day/);
    expect(() => dateInPeriod("2027-03-10", "04-31")).toThrow(/month-day/);
    expect(() => dateInPeriod("2027-03-10", "12-31", "13-01")).toThrow(/month-day/);
  });
});
