// Longest palindromic substring length for each input line.
//
// Input:  the sole file in MAKEFUN_INPUT_DIR (fallback /input), named
//         <id>.in. Printable ASCII lines, each terminated by LF.
// Output: MAKEFUN_OUTPUT_DIR (fallback /output)/<id>.out with one decimal
//         integer per input line, LF-terminated.
//
// Characters are compared exactly as written: letter case, spaces and
// punctuation all count. An empty line answers 0. Nothing after the
// final LF is a line.
//
// Algorithm: Manacher's algorithm, O(n) time and O(n) extra space per
// line. Two radius arrays are computed over the raw bytes of the line:
//   d1[i] = number of odd-length palindromes centred at i, so the
//           longest such palindrome has length 2 * d1[i] - 1.
//   d2[i] = number of even-length palindromes centred between i-1 and i,
//           so the longest such palindrome has length 2 * d2[i].
// No sentinel characters are inserted into the text, so lines that
// themselves contain characters such as ^, # or $ are handled exactly.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Longest palindromic substring length in buf[start..end).
// `radii` is scratch space reused across lines; it must hold at least
// end - start entries.
function longestPalindrome(
  buf: Buffer,
  start: number,
  end: number,
  radii: Int32Array,
): number {
  const n = end - start;
  if (n === 0) return 0;

  let best = 1;

  // Odd-length palindromes.
  let left = 0;
  let right = -1; // rightmost reached index, relative to start
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(radii[left + right - i], right - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    radii[i] = k;
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
  }
  if (best === n) return best;

  // Even-length palindromes.
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(radii[left + right - i + 1], right - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    radii[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
  }

  return best;
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  // The grader mounts exactly one <id>.in file; sorting keeps the pick
  // deterministic even if the directory ever held more.
  const names = readdirSync(inputDir)
    .filter((name) => name.endsWith(".in"))
    .sort();
  const inputName = names.length > 0 ? names[0] : readdirSync(inputDir)[0];
  const id = inputName.endsWith(".in") ? inputName.slice(0, -3) : inputName;

  const data = readFileSync(join(inputDir, inputName));

  const answers: string[] = [];
  let radii = new Int32Array(8192);

  // Walk line by line over the raw bytes. A line ends at LF (byte 10);
  // the LF itself is not part of the line. If the file ends with LF,
  // there is no extra line after it. A final line without a trailing
  // LF is still answered, for robustness.
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      const len = i - lineStart;
      if (len > radii.length) radii = new Int32Array(len);
      answers.push(String(longestPalindrome(data, lineStart, i, radii)));
      lineStart = i + 1;
    }
  }
  if (lineStart < data.length) {
    const len = data.length - lineStart;
    if (len > radii.length) radii = new Int32Array(len);
    answers.push(
      String(longestPalindrome(data, lineStart, data.length, radii)),
    );
  }

  mkdirSync(outputDir, { recursive: true });
  const text = answers.length === 0 ? "" : answers.join("\n") + "\n";
  writeFileSync(join(outputDir, id + ".out"), text);
}

main();
