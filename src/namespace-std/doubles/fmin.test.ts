import { describe, it } from "node:test";
import { expect } from "chai";
import { fmin } from "./index.ts";

describe(fmin.name, () => {
	it("returns the smaller of two finite numbers", () => {
		expect(fmin(2, 5)).to.equal(2);
		expect(fmin(5, 2)).to.equal(2);
		expect(fmin(-5, -2)).to.equal(-5);
		expect(fmin(3, 3)).to.equal(3);
		expect(Object.is(fmin(Number.MIN_VALUE, 0), 0)).to.equal(true);
		expect(fmin(-Number.MIN_VALUE, 0)).to.equal(-Number.MIN_VALUE);
	});

	it("handles signed zeros", () => {
		expect(Object.is(fmin(0, 0), 0)).to.equal(true);
		expect(Object.is(fmin(-0, 0), -0)).to.equal(true);
		expect(Object.is(fmin(0, -0), -0)).to.equal(true);
		expect(Object.is(fmin(-0, -0), -0)).to.equal(true);
	});

	it("handles infinities", () => {
		expect(fmin(Infinity, 1)).to.equal(1);
		expect(fmin(-Infinity, 1)).to.equal(-Infinity);
		expect(fmin(-Infinity, Infinity)).to.equal(-Infinity);
		expect(fmin(Infinity, Infinity)).to.equal(Infinity);
		expect(fmin(-Infinity, -Infinity)).to.equal(-Infinity);
	});

	it("treats NaN as missing data", () => {
		expect(fmin(NaN, 1)).to.equal(1);
		expect(fmin(1, NaN)).to.equal(1);
		expect(fmin(NaN, Infinity)).to.equal(Infinity);
		expect(fmin(Infinity, NaN)).to.equal(Infinity);
		expect(Object.is(fmin(NaN, 0), 0)).to.equal(true);
		expect(Object.is(fmin(0, NaN), 0)).to.equal(true);
		expect(Object.is(fmin(NaN, -0), -0)).to.equal(true);
		expect(Object.is(fmin(-0, NaN), -0)).to.equal(true);
		expect(fmin(NaN, NaN)).to.be.NaN;
	});
});
