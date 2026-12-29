import { describe, it } from "node:test";
import { expect } from "chai";
import { fmax } from "./index.ts";

describe(fmax.name, () => {
	it("returns the larger of two finite numbers", () => {
		expect(fmax(2, 5)).to.equal(5);
		expect(fmax(5, 2)).to.equal(5);
		expect(fmax(-5, -2)).to.equal(-2);
		expect(fmax(3, 3)).to.equal(3);
		expect(fmax(Number.MIN_VALUE, 0)).to.equal(Number.MIN_VALUE);
		expect(Object.is(fmax(-Number.MIN_VALUE, 0), 0)).to.equal(true);
	});

	it("handles signed zeros", () => {
		expect(Object.is(fmax(0, 0), 0)).to.equal(true);
		expect(Object.is(fmax(-0, 0), 0)).to.equal(true);
		expect(Object.is(fmax(0, -0), 0)).to.equal(true);
		expect(Object.is(fmax(-0, -0), -0)).to.equal(true);
	});

	it("handles infinities", () => {
		expect(fmax(Infinity, 1)).to.equal(Infinity);
		expect(fmax(-Infinity, 1)).to.equal(1);
		expect(fmax(-Infinity, Infinity)).to.equal(Infinity);
		expect(fmax(Infinity, Infinity)).to.equal(Infinity);
		expect(fmax(-Infinity, -Infinity)).to.equal(-Infinity);
	});

	it("treats NaN as missing data", () => {
		expect(fmax(NaN, 1)).to.equal(1);
		expect(fmax(1, NaN)).to.equal(1);
		expect(fmax(NaN, -Infinity)).to.equal(-Infinity);
		expect(fmax(-Infinity, NaN)).to.equal(-Infinity);
		expect(Object.is(fmax(NaN, -0), -0)).to.equal(true);
		expect(Object.is(fmax(-0, NaN), -0)).to.equal(true);
		expect(Object.is(fmax(NaN, 0), 0)).to.equal(true);
		expect(Object.is(fmax(0, NaN), 0)).to.equal(true);
		expect(fmax(NaN, NaN)).to.be.NaN;
	});
});
