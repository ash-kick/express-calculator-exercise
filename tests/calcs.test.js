import { describe, test, expect } from "vitest";
import { mean, median, mode, checkNums, all } from "../calcs.js";

describe("Mean function", () => {
     test("test if this function calculates mean", () => {
          const input = { num: "1,2,3,4,5" };
          expect(mean(input)).toBe(3);
     });
});

describe("Mode function", () => {
     test("test if this function calculates mode", () => {
          const input = { num: "10,11,5,4,11" };
          expect(mode(input)).toBe("11");
     });
});

describe("Median function", () => {
     test("test if this function calculates median", () => {
          const input = { num: "10,11,5,4,11" };
          expect(median(input)).toBe(10);
     });
});

describe("All function", () => {
     test("test if this function calculates all values", () => {
          const input = { num: "10,11,5,4,11" };
          expect(all(input)).toStrictEqual({ response: { operation: "all", mean: 8.2, median: 10, mode: "11" } });
     });
});

describe("checkNums function", () => {
     test("returns false for words", () => {
          const input = { num: "10,11,5,4,wow" };
          expect(checkNums(input)).toBe(false);
     });
});
