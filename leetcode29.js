var divide = function (dividend, divisor) {
  const INT_MIN = -2147483647;
  const INT_MAX = 2147483647;

  if (dividend === INT_MIN && divisor === -1) {
    return INT_MAX;
  }

  let isNegative = dividend < 0 !== divisor < 0;
  let a = BigInt(Math.abs(dividend));
  let b = BigInt(Math.abs(divisor));

  let quotient = 0n;
  while (a > b) {
    a -= b;
    quotient += 1n;
  }

  if (isNegative) {
    quotient = -quotient;
  }

  return Number(
    quotient > INT_MAX ? INT_MAX : quotient < INT_MIN ? INT_MIN : quotient
  );
};

// ABove method fails when dividend and divisor is both one , becouse as dividend by divisor should be 1 and in above senario we substracting the output becomes 0.

// Now will use , Binary long Division.
