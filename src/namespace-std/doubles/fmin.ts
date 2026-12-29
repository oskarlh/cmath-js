/**
 * Returns the smaller of two floating-point arguments, treating `NaN` as missing data
 * (if one argument is `NaN`, the other argument is returned).
 * Unlike JavaScript's `Math.min()`, `fmin(1, NaN)` returns `1` instead of `NaN`.
 *
 * Read about the original function here:
 * - {@link https://en.cppreference.com/c/numeric/math/fmin|Cppreference (C)}
 * - {@link https://en.cppreference.com/cpp/numeric/math/fmin|Cppreference (C++)}
 * - {@link https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3096.pdf#subsubsection.7.12.12.3|The C23 final draft specification, chapter 7}
 * - {@link https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3096.pdf#subsubsection.13.10.9.3|The C23 final draft specification, annex F}
 *
 * @returns The smaller of `x` and `y`
 */
export function fmin(/*double*/ x: number, /*double*/ y: number): /*double*/ number {
	if (Number.isNaN(x)) {
		return y;
	}
	if (Number.isNaN(y)) {
		return x;
	}
	return Math.min(x, y);
}
