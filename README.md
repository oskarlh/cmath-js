# cmath-js

Implementation of parts of C++'s numerics libraries in TypeScript/JavaScript, including functions C++ inherits from C.

## Floating-point functions

- [`copysign`](https://en.cppreference.com/c/numeric/math/copysign)
- [`fabs`](https://en.cppreference.com/c/numeric/math/fabs)
- [`fdim`](https://en.cppreference.com/c/numeric/math/fdim)
- [`fmax`](https://en.cppreference.com/c/numeric/math/fmax)
- [`fmin`](https://en.cppreference.com/c/numeric/math/fmin)
- [`fpclassify`](https://en.cppreference.com/c/numeric/math/fpclassify)
- [`frexp`](https://en.cppreference.com/c/numeric/math/frexp)
- [`hypot`](https://en.cppreference.com/cpp/numeric/math/hypot)
- [`iscanonical`](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3096.pdf#subsubsection.7.12.3.2)
- [`isfinite`](https://en.cppreference.com/c/numeric/math/isfinite)
- [`isinf`](https://en.cppreference.com/c/numeric/math/isinf)
- [`isnan`](https://en.cppreference.com/c/numeric/math/isnan)
- [`isnormal`](https://en.cppreference.com/c/numeric/math/isnormal)
- [`issignaling`](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3096.pdf#subsubsection.7.12.3.8)
- [`issubnormal`](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3096.pdf#subsubsection.7.12.3.9)
- [`iszero`](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3096.pdf#subsubsection.7.12.3.10)
- [`ldexp`](https://en.cppreference.com/c/numeric/math/ldexp)
- [`nan`](https://en.cppreference.com/c/numeric/math/nan)
- [`nextafter`](https://en.cppreference.com/c/numeric/math/nextafter)
- [`pow`](https://en.cppreference.com/c/numeric/math/pow)

## Integer functions

These functions accept either a `bigint` or an integer `number`:

- [`abs`](https://en.cppreference.com/c/numeric/math/abs)
- [`bit_ceil`](https://en.cppreference.com/cpp/numeric/bit_ceil)
- [`bit_floor`](https://en.cppreference.com/cpp/numeric/bit_floor)
- [`bit_width`](https://en.cppreference.com/cpp/numeric/bit_width)
- [`countl_one`](https://en.cppreference.com/cpp/numeric/countl_one) as `create_countl_one`, which is used this way:
  ```ts
  import { create_countl_one } from "cmath-js";
  const countl_one_u16 = create_countl_one({ bits: 16 });
  const integer = 0xf0_00;
  // Prints "1111000000000000 has 4 leading one bits."
  console.log(
  	`${integer.toString(2).padStart(16, "0")} has ${countl_one_u16(integer)} leading one bits.`,
  );
  ```
- [`countl_zero`](https://en.cppreference.com/cpp/numeric/countl_zero) as `create_countl_zero`
- [`countr_one`](https://en.cppreference.com/cpp/numeric/countr_one) as `create_countr_one`
- [`countr_zero`](https://en.cppreference.com/cpp/numeric/countr_zero) as `create_countr_zero`
- [`div`](https://en.cppreference.com/cpp/numeric/math/div)
- [`gcd`](https://en.cppreference.com/cpp/numeric/gcd). Example:
  ```ts
  import { gcd } from "cmath-js";
  // Prints "The greatest common divisor of 24 and 32 is 8."
  console.log(`The greatest common divisor of 24 and 32 is ${gcd(24, 32)}.`);
  ```
- [`has_single_bit`](https://en.cppreference.com/cpp/numeric/has_single_bit)
- [`lcm`](https://en.cppreference.com/cpp/numeric/lcm)
- [`popcount`](https://en.cppreference.com/cpp/numeric/popcount)

## Functions for both floats and ints

- [`iota`](https://en.cppreference.com/cpp/algorithm/iota)
- [`signbit`](https://en.cppreference.com/c/numeric/math/signbit)

## Mathematical constants

- Constants in [the `std::numbers` namespace](https://en.cppreference.com/cpp/numeric/constants) are available from the `numbers` subpath export. Example:
  ```ts
  import { sqrt3 } from "cmath-js/numbers";
  console.log(`The square root of 3 is ${sqrt3}.`);
  ```

## Test coverage

The test coverage is a perfect 100% and enforced by the publishing and pull request verification workflows.

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md)
