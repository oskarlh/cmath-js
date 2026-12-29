import { describe, it } from "node:test";
import { expect } from "chai";
import { fdim } from "./index.ts";

describe(fdim.name, () => {
	it("returns the positive difference when x > y", () => {
		expect(fdim(5, 2)).to.equal(3);
		expect(fdim(-2, -5)).to.equal(3);
		expect(fdim(1.5, -2.5)).to.equal(4);
		expect(fdim(Number.MIN_VALUE, 0)).to.equal(Number.MIN_VALUE);
		expect(fdim(0, -Number.MIN_VALUE)).to.equal(Number.MIN_VALUE);
		expect(fdim(Number.MAX_VALUE, -Number.MAX_VALUE)).to.equal(Infinity);
	});

	it("returns +0 when x <= y", () => {
		expect(Object.is(fdim(2, 5), 0)).to.equal(true);
		expect(Object.is(fdim(-5, -2), 0)).to.equal(true);
		expect(Object.is(fdim(3, 3), 0)).to.equal(true);
		expect(Object.is(fdim(-3, -3), 0)).to.equal(true);
		expect(Object.is(fdim(-Number.MIN_VALUE, 0), 0)).to.equal(true);
		expect(Object.is(fdim(0, 0), 0)).to.equal(true);
		expect(Object.is(fdim(-0, 0), 0)).to.equal(true);
		expect(Object.is(fdim(0, -0), 0)).to.equal(true);
		expect(Object.is(fdim(-0, -0), 0)).to.equal(true);
	});

	it("handles infinities", () => {
		expect(fdim(Infinity, -Infinity)).to.equal(Infinity);
		expect(fdim(Infinity, 1)).to.equal(Infinity);
		expect(fdim(1, -Infinity)).to.equal(Infinity);
		expect(Object.is(fdim(Infinity, Infinity), 0)).to.equal(true);
		expect(Object.is(fdim(-Infinity, -Infinity), 0)).to.equal(true);
		expect(Object.is(fdim(-Infinity, Infinity), 0)).to.equal(true);
		expect(Object.is(fdim(-Infinity, 1), 0)).to.equal(true);
		expect(Object.is(fdim(1, Infinity), 0)).to.equal(true);
	});

	it("returns NaN when either argument is NaN", () => {
		expect(fdim(NaN, 1)).to.be.NaN;
		expect(fdim(1, NaN)).to.be.NaN;
		expect(fdim(NaN, NaN)).to.be.NaN;
		expect(fdim(NaN, Infinity)).to.be.NaN;
		expect(fdim(Infinity, NaN)).to.be.NaN;
	});
});
