// Password Generator — pure helpers (no DOM, no storage, no logging).
// Randomness comes from crypto.getRandomValues in the browser. The
// generated password is returned to the component only; it is never sent,
// stored or logged anywhere.

const CLASSES = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?/|",
};

// Characters that are easy to mix up when reading or typing: zero, capital
// O, one, lowercase L, capital I and the vertical bar.
const AMBIGUOUS = "0O1lI|";

function classPools(options) {
  const o = options ?? {};
  return Object.keys(CLASSES)
    .filter((key) => o[key])
    .map((key) => {
      const chars = o.excludeAmbiguous
        ? [...CLASSES[key]].filter((ch) => !AMBIGUOUS.includes(ch)).join("")
        : CLASSES[key];
      return chars;
    })
    .filter(Boolean);
}

// Every character a generated password may use, for the chosen options:
// { lowercase, uppercase, numbers, symbols, excludeAmbiguous }.
export function poolFor(options) {
  return classPools(options).join("");
}

// Estimated entropy in bits: length * log2(pool size). This is an estimate
// that assumes each character is picked at random from the pool; it is not
// a promise about how any real attacker would do.
export function entropyBits(options) {
  const length = Number(options?.length);
  const poolSize = poolFor(options).length;
  if (!Number.isFinite(length) || length <= 0 || poolSize < 2) return 0;
  return length * Math.log2(poolSize);
}

export function strengthLabel(bits) {
  const value = Number(bits) || 0;
  if (value < 40) return "Weak";
  if (value < 60) return "Fair";
  if (value < 80) return "Strong";
  return "Very strong";
}

// Unbiased random index in [0, maxExclusive) from crypto.getRandomValues,
// using rejection sampling so no value is more likely than another.
function secureRandomIndex(maxExclusive) {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj?.getRandomValues) {
    throw new Error("This browser does not provide crypto.getRandomValues, so a password cannot be generated here.");
  }
  const range = 2 ** 32;
  const limit = Math.floor(range / maxExclusive) * maxExclusive;
  const buf = new Uint32Array(1);
  let value;
  do {
    cryptoObj.getRandomValues(buf);
    value = buf[0];
  } while (value >= limit);
  return value % maxExclusive;
}

// options: { length (4-128), lowercase, uppercase, numbers, symbols,
//            excludeAmbiguous }
// randomIndex(maxExclusive) is injectable for tests; by default it uses
// crypto.getRandomValues with rejection sampling.
// At least one character from each selected class is included (when the
// length allows it), the rest are filled from the full pool, and the
// result is shuffled with Fisher-Yates using the same random source, so
// the guaranteed characters are not in predictable positions.
// Throws an Error with a plain message on invalid options.
export function generatePassword(options, randomIndex = secureRandomIndex) {
  const o = options ?? {};
  const length = Number(o.length);
  if (!Number.isInteger(length) || length < 4 || length > 128) {
    throw new Error("Password length must be a whole number between 4 and 128.");
  }
  const pools = classPools(o);
  if (!pools.length) {
    throw new Error("Choose at least one character type: lowercase, uppercase, numbers or symbols.");
  }
  const pick = (chars) => {
    const index = randomIndex(chars.length);
    if (!Number.isInteger(index) || index < 0 || index >= chars.length) {
      throw new Error("Random source returned an out-of-range index.");
    }
    return chars[index];
  };
  const pool = pools.join("");
  const chars = [];
  if (length >= pools.length) {
    for (const classPool of pools) chars.push(pick(classPool));
  }
  while (chars.length < length) chars.push(pick(pool));
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    if (!Number.isInteger(j) || j < 0 || j > i) {
      throw new Error("Random source returned an out-of-range index.");
    }
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}
