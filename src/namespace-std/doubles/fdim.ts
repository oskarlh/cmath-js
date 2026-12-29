/**
 * Returns the positive difference between `x` and `y`:
 * `x - y` if `x > y`, and `+0` if `x <= y`.
 *
 * Read about the original function here:
 * - {@link https://en.cppreference.com/c/numeric/math/fdim|Cppreference (C)}
 * - {@link https://en.cppreference.com/cpp/numeric/math/fdim|Cppreference (C++)}
 * - {@link https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3096.pdf#subsubsection.7.12.12.1|The C23 final draft specification, chapter 7}
 * - {@link https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3096.pdf#subsubsection.13.10.9.1|The C23 final draft specification, annex F}
 *
 * @returns The positive difference between `x` and `y`
 */
export function fdim(/*double*/ x: number, /*double*/ y: number): /*double*/ number {
	return x <= y ? 0 : x - y;
}
