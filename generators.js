// Calculation questions: random numbers in, answers worked out by code. GEN[courseCode] = list of makers.

// questions built from random numbers, with answers calculated rather than typed
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pickOne = (a) => a[rnd(0, a.length - 1)];
function make(q, right, ...near) {
  const seen = new Set([String(right)]),
    w = [];
  for (const x of near) {
    const s = String(x);
    if (!seen.has(s)) {
      seen.add(s);
      w.push(s);
    }
    if (w.length === 2) break;
  }
  for (let k = 1; w.length < 2; k++) {
    const t = isNaN(Number(right))
      ? String(right).replace(/\d+/, (m) => +m + k)
      : String(Number(right) + k);
    if (!seen.has(t)) {
      seen.add(t);
      w.push(t);
    }
  }
  return [q, String(right), ...w];
}
const list = (n) => Array.from({ length: n }, () => rnd(1, 20));
const pw = (a, n) => (a === 1 ? "" : a) + "x" + (n === 1 ? "" : "^" + n);
const toBin = () => {
  const n = rnd(5, 255);
  return make(`What is ${n} in binary?`, n.toString(2), (n + 1).toString(2), (n - 1).toString(2));
};
const fromBin = () => {
  const n = rnd(5, 255);
  return make(`What is binary ${n.toString(2)} in decimal?`, n, n + 1, n - 1, n + 2);
};
const fromHex = () => {
  const n = rnd(17, 255);
  return make(
    `What is hexadecimal ${n.toString(16).toUpperCase()} in decimal?`,
    n,
    n + 16,
    n - 1,
    n + 1,
  );
};
const bits = () => {
  const a = rnd(0, 15),
    b = rnd(0, 15),
    [name, v] = pickOne([
      ["AND", a & b],
      ["OR", a | b],
      ["XOR", a ^ b],
    ]),
    f = (x) => x.toString(2).padStart(4, "0");
  return make(`${f(a)} ${name} ${f(b)} = ?`, f(v), f(a & b), f(a | b), f(a ^ b), f(15 - v));
};
const GEN = {
  "MAT 101": [
    () => {
      const x = rnd(2, 15),
        a = rnd(2, 9),
        b = rnd(1, 20);
      return make(`Solve: ${a}x + ${b} = ${a * x + b}`, x, x + 1, x - 1);
    },
    () => {
      const p = rnd(1, 8),
        q = p + rnd(1, 6);
      return make(
        `Roots of x² - ${p + q}x + ${p * q} = 0?`,
        `${p} and ${q}`,
        `-${p} and -${q}`,
        `${p} and ${q + 1}`,
      );
    },
    () => {
      const n = rnd(4, 10),
        r = 2,
        c = (n * (n - 1)) / 2;
      return make(`What is ${n}C${r}?`, c, n * (n - 1), n * 2);
    },
    () => {
      const a = rnd(2, 6),
        r = rnd(2, 4);
      return make(
        `Next term: ${a}, ${a * r}, ${a * r * r}, ?`,
        a * r * r * r,
        a * r * r + a * r,
        a * r * r * r + r,
      );
    },
    () => {
      const b = pickOne([2, 3, 5, 10]),
        n = rnd(2, 4);
      return make(`log base ${b} of ${b ** n} = ?`, n, b, n + 1);
    },
  ],
  "MAT 161": [
    () => {
      const m = rnd(5, 15),
        d = rnd(1, 4),
        e = rnd(1, 4),
        a = [m - d, m + d, m - e, m + e, m];
      return make(`Mean of ${a.join(", ")}?`, m, m + 1, m - 1);
    },
    () => {
      const a = list(5),
        s = [...a].sort((x, y) => x - y);
      return make(`Median of ${a.join(", ")}?`, s[2], a[2], s[1], s[3]);
    },
    () => {
      const a = list(6),
        r = Math.max(...a) - Math.min(...a);
      return make(`Range of ${a.join(", ")}?`, r, Math.max(...a), r + 1);
    },
    () => {
      const m = rnd(1, 20),
        o = [];
      while (o.length < 3) {
        const x = rnd(1, 20);
        if (x !== m && !o.includes(x)) o.push(x);
      }
      const a = [m, o[0], m, o[1], m, o[2]];
      return make(`Mode of ${a.join(", ")}?`, m, o[0], o[1]);
    },
  ],
  "MAT 201": [
    () => {
      const a = rnd(2, 12),
        n = rnd(3, 7);
      return make(`Derivative of ${pw(a, n)}?`, pw(a * n, n - 1), pw(a, n - 1), pw(a * n, n));
    },
    () => {
      const k = rnd(2, 9),
        n = rnd(2, 6);
      return make(
        `Integral of ${pw(k * (n + 1), n)}?`,
        pw(k, n + 1) + " + C",
        pw(k * (n + 1), n + 1) + " + C",
        pw(k * (n + 1) * n, n - 1) + " + C",
      );
    },
    () => {
      const a = rnd(2, 12);
      return make(
        `Limit of (x² - ${a * a}) / (x - ${a}) as x approaches ${a}?`,
        2 * a,
        a,
        0,
        a * a,
      );
    },
  ],
  "CSC 217": [toBin, fromBin, fromHex],
  "IFT 219": [toBin, fromBin, bits],
  "COS 107": [
    () => {
      const a = rnd(10, 99),
        b = rnd(2, 9);
      return make(
        `In Python, what is ${a} // ${b}?`,
        Math.floor(a / b),
        a % b,
        Math.floor(a / b) + 1,
      );
    },
    () => {
      const a = rnd(10, 99),
        b = rnd(2, 9);
      return make(`In Python, what is ${a} % ${b}?`, a % b, Math.floor(a / b), b);
    },
    () => {
      const a = rnd(1, 9),
        b = a + rnd(2, 9);
      return make(`In Python, what is len(range(${a}, ${b}))?`, b - a, b - a + 1, b);
    },
    () => {
      const a = rnd(2, 9),
        b = rnd(2, 9),
        c = rnd(2, 9);
      return make(`In Python, what is ${a} + ${b} * ${c}?`, a + b * c, (a + b) * c, a * b + c);
    },
  ],
};
function generated(code) {
  const out = [],
    seen = new Set();
  while (out.length < 6) {
    const q = pickOne(GEN[code])();
    if (!seen.has(q[0])) {
      seen.add(q[0]);
      out.push(q);
    }
  }
  return out;
}
const sum = (a) => a.reduce((x, y) => x + y, 0),
  mod = (a, b) => ((a % b) + b) % b,
  L2 = (n) => Math.ceil(Math.log2(n));
function fifo(r, f) {
  const m = [];
  let n = 0;
  for (const p of r)
    if (!m.includes(p)) {
      n++;
      m.push(p);
      if (m.length > f) m.shift();
    }
  return n;
}
const nQ = (q, v) => make(q, v, v + 1, v - 1, v + 2);
const sheet = [
  () => {
    const a = [rnd(2, 30), rnd(2, 30), rnd(2, 30)];
    return nQ(`A1=${a[0]}, A2=${a[1]}, A3=${a[2]}. What does =SUM(A1:A3) give?`, sum(a));
  },
  () => {
    const a = [rnd(2, 30), rnd(31, 60), rnd(2, 30)];
    return nQ(`A1=${a[0]}, A2=${a[1]}, A3=${a[2]}. What does =MAX(A1:A3) give?`, a[1]);
  },
  () => {
    const a = rnd(2, 9),
      b = rnd(2, 9),
      c = rnd(2, 9);
    return make(
      `In a spreadsheet, what does =${a}+${b}*${c} give?`,
      a + b * c,
      (a + b) * c,
      a * b + c,
    );
  },
];
const basics = [
  toBin,
  fromBin,
  () => {
    const n = rnd(2, 64);
    return make(`How many bytes are in ${n} KiB?`, n * 1024, n * 1000, n * 512);
  },
];
const pm = [
  () => {
    let o, m, p;
    do {
      o = rnd(2, 8);
      m = o + rnd(1, 6);
      p = m + rnd(1, 12);
    } while ((o + 4 * m + p) % 6);
    const e = (o + 4 * m + p) / 6;
    return make(
      `PERT expected time if optimistic=${o}, most likely=${m}, pessimistic=${p}?`,
      e,
      m === e ? e + 2 : m,
      e + 1,
    );
  },
  () => {
    const es = rnd(2, 30),
      f = rnd(1, 12);
    return nQ(`Early start = day ${es}, late start = day ${es + f}. What is the float?`, f);
  },
  () => {
    const ev = rnd(20, 90) * 100,
      ac = ev + pickOne([-1, 1]) * rnd(1, 15) * 100;
    return make(`Cost variance if EV = ${ev} and AC = ${ac}?`, ev - ac, ac - ev, ev + ac);
  },
];
const stats = [
  () => {
    const r = rnd(2, 9),
      c = rnd(2, 9);
    return make(
      `Degrees of freedom for a ${r} by ${c} contingency table?`,
      (r - 1) * (c - 1),
      r * c,
      r + c - 2,
      r * c - 1,
    );
  },
  () => {
    const m = rnd(5, 40),
      d = rnd(1, 4);
    return make(
      `Population variance of ${m - d}, ${m + d}, ${m - d}, ${m + d}?`,
      d * d,
      d,
      2 * d,
      m,
    );
  },
  () => {
    const s = rnd(2, 12),
      n = pickOne([4, 9, 16, 25, 36, 49, 64, 81, 100]),
      v = s * Math.sqrt(n);
    return make(`Standard error if standard deviation = ${v} and n = ${n}?`, s, v, s * 2);
  },
];
Object.assign(GEN, {
  "COS 101": basics,
  "CSC 103": basics,
  "CSC 201": sheet,
  "CSC 301": sheet,
  "CSC 205": [
    () => {
      const a = rnd(2, 15),
        b = rnd(2, 15);
      return make(
        `FCFS: P1 runs ${a}ms, P2 runs ${b}ms, then P3. How long does P3 wait?`,
        a + b,
        a,
        b,
        a + b + 1,
      );
    },
    () => {
      const q = rnd(2, 6),
        n = rnd(7, 40);
      return make(
        `Round robin, quantum ${q}ms: how many time slices does a ${n}ms burst need?`,
        Math.ceil(n / q),
        Math.floor(n / q),
        n - q,
      );
    },
    () => {
      const p = pickOne([2, 4, 8]),
        s = rnd(9, 90);
      return make(
        `How many ${p}KB pages does a ${s}KB process need?`,
        Math.ceil(s / p),
        Math.floor(s / p),
        s - p,
      );
    },
  ],
  "CSC 325": [
    () => {
      const h = rnd(20, 180),
        a = rnd(0, 199),
        b = rnd(0, 199);
      return make(
        `Disk head at ${h}, FCFS requests ${a} then ${b}. Total head movement?`,
        Math.abs(h - a) + Math.abs(a - b),
        Math.abs(h - b),
        Math.abs(a - b),
      );
    },
    () => {
      const r = Array.from({ length: 7 }, () => rnd(1, 5));
      return nQ(`FIFO with 3 frames, initially empty. Page faults for ${r.join(" ")}?`, fifo(r, 3));
    },
  ],
  "CSC 221": [
    () => {
      const [a, b, c] = shuffle(
        list(12)
          .filter((x, i, s) => s.indexOf(x) === i)
          .concat([31, 42, 53]),
      ).slice(0, 3);
      return make(`Push ${a}, push ${b}, pop, push ${c}. What is on top?`, c, a, b);
    },
    () => {
      const a = rnd(1, 30),
        b = rnd(31, 60),
        c = rnd(61, 90);
      return make(`Enqueue ${a}, ${b}, ${c}, then dequeue once. What is at the front?`, b, a, c);
    },
    () => {
      const a = rnd(2, 9),
        b = rnd(2, 9),
        c = rnd(2, 9);
      return make(
        `Evaluate the postfix expression: ${a} ${b} + ${c} *`,
        (a + b) * c,
        a + b * c,
        a * b + c,
      );
    },
  ],
  "CS 213": [
    () => {
      const n = rnd(10, 500);
      return make(
        `Most comparisons binary search needs for ${n} sorted items?`,
        Math.floor(Math.log2(n)) + 1,
        Math.floor(Math.log2(n)) - 1,
        Math.ceil(n / 2),
      );
    },
    () => {
      const n = rnd(5, 40);
      return make(
        `Comparisons made by a basic bubble sort on ${n} items (no early exit)?`,
        (n * (n - 1)) / 2,
        n * n,
        n - 1,
      );
    },
    () => {
      const n = rnd(3, 30),
        m = rnd(3, 30);
      return make(
        `Loop i runs ${n} times, with loop j running ${m} times inside. Inner body runs?`,
        n * m,
        n + m,
        n * n,
      );
    },
  ],
  "CSC 207": [
    () => {
      const a = rnd(10, 99),
        b = rnd(2, 9);
      return make(
        `In C, what is the int result of ${a} / ${b}?`,
        Math.floor(a / b),
        a % b,
        Math.floor(a / b) + 1,
      );
    },
    () => {
      const n = rnd(4, 30);
      return make(
        `int s=0; for(i=1;i<=${n};i++) s+=i;  What is s?`,
        (n * (n + 1)) / 2,
        (n * (n - 1)) / 2,
        n,
      );
    },
    () => {
      const x = rnd(2, 40),
        y = rnd(2, 20);
      return make(`int x=${x}; x += ${y}; x++;  What is x?`, x + y + 1, x + y, x + 1);
    },
  ],
  "CSC 303": [
    () => {
      const a = rnd(1, 9),
        b = rnd(1, 9),
        c = rnd(1, 9);
      return make(
        `In Java, what does "" + ${a} + ${b} + ${c} give?`,
        `${a}${b}${c}`,
        a + b + c,
        `${a + b}${c}`,
        `${a}${b + c}`,
        "a compile error",
      );
    },
    () => {
      const a = rnd(1, 9),
        b = rnd(1, 9),
        c = rnd(1, 9);
      return make(
        `In Java, what does ${a} + ${b} + "${c}" give?`,
        `${a + b}${c}`,
        `${a}${b}${c}`,
        a + b + c,
        "a compile error",
      );
    },
    () => {
      const n = rnd(3, 60);
      return make(`int[] a = new int[${n}]; What is the last valid index?`, n - 1, n, n + 1);
    },
  ],
  "CSC 215": [
    () => {
      const a = rnd(10, 99),
        b = rnd(2, 9);
      return make(`In Visual Basic, what is ${a} Mod ${b}?`, a % b, Math.floor(a / b), b);
    },
    () => {
      const a = rnd(10, 99),
        b = rnd(2, 9);
      return make(
        `In Visual Basic, what is ${a} \\ ${b}?`,
        Math.floor(a / b),
        a % b,
        Math.floor(a / b) + 1,
      );
    },
  ],
  "CSC 371": [
    () => {
      const n = rnd(3, 30);
      return make(`In Haskell, what is sum [1..${n}]?`, (n * (n + 1)) / 2, (n * (n - 1)) / 2, n);
    },
    () => {
      const n = rnd(5, 80);
      return make(
        `In Haskell, what is length (filter even [1..${n}])?`,
        Math.floor(n / 2),
        Math.ceil(n / 2) + 1,
        n,
      );
    },
    () => {
      const k = rnd(2, 9),
        a = rnd(2, 9);
      return make(`In Haskell, what is head (map (*${k}) [${a}..])?`, k * a, a, k + a);
    },
  ],
  "INS 401": pm,
  "CSC 441": pm,
  "CSC 439": stats,
  "CSC 419": stats,
  "CSC 427": [
    () => {
      const a = rnd(0, 40),
        b = a + 2 * rnd(1, 20);
      return make(
        `Bisection on [${a}, ${b}]: what is the first midpoint?`,
        (a + b) / 2,
        b - a,
        a + b,
      );
    },
    () => {
      const b = 2 * rnd(1, 15);
      return make(
        `Trapezium rule, one strip, for x² from 0 to ${b}?`,
        (b * b * b) / 2,
        (b * b * b) / 3,
        b * b,
      );
    },
    () => {
      const y = rnd(1, 20),
        k = rnd(2, 9),
        x = rnd(1, 9);
      return make(
        `One Euler step for y' = ${k}x from (${x}, ${y}) with h = 1. New y?`,
        y + k * x,
        y + k,
        k * x,
      );
    },
  ],
  "CSC 433": [
    () => {
      const d = rnd(5, 30),
        s = rnd(2, 10);
      return make(
        `EOQ if annual demand=${d * d * s}, order cost=${s}, holding cost=${2 * s * s}?`,
        d,
        d * 2,
        d * s,
      );
    },
    () => {
      const m = pickOne([10, 20, 25, 50]),
        l = rnd(1, m - 1);
      return make(
        `Server utilisation if arrivals = ${l}/hr and service = ${m}/hr?`,
        Math.round((100 * l) / m) + "%",
        Math.round((100 * (m - l)) / m) + "%",
        l + m + "%",
        l + "%",
      );
    },
    () => {
      const a = rnd(2, 9),
        b = rnd(2, 9),
        x = rnd(2, 20),
        y = rnd(2, 20);
      return make(
        `Value of Z = ${a}x + ${b}y at corner (${x}, ${y})?`,
        a * x + b * y,
        b * x + a * y,
        a * x * b * y,
      );
    },
  ],
  "CSC 429": [
    () => {
      const a = rnd(2, 7),
        c = rnd(1, 9),
        m = pickOne([10, 11, 13, 16, 31]),
        x = rnd(1, 9);
      return make(
        `Linear congruential: next X if X=${x}, a=${a}, c=${c}, m=${m}?`,
        mod(a * x + c, m),
        a * x + c,
        mod(a * x, m),
        mod(a * x + c + 1, m),
      );
    },
    () => {
      const s = rnd(4, 30),
        r = rnd(2, 20) * s;
      return make(
        `Daily demand ${r / s} units, lead time ${s} days. Reorder point (no safety stock)?`,
        r,
        r / s + s,
        r + s,
      );
    },
  ],
  "CSC 431": [
    () => {
      const n = rnd(5, 500);
      return make(
        `Fewest flip-flops needed to represent ${n} states?`,
        L2(n),
        L2(n) + 1,
        L2(n) - 1,
      );
    },
    () => {
      const n = rnd(2, 12);
      return make(`How many outputs can a ${n}-input decoder have?`, 2 ** n, 2 * n, n * n);
    },
    toBin,
  ],
  "CSC 335": [
    () => {
      const k = rnd(2, 6),
        n = rnd(2, 6);
      return make(
        `How many strings of length ${n} over an alphabet of ${k} symbols?`,
        k ** n,
        n ** k,
        k * n,
      );
    },
    () => {
      const n = rnd(2, 12);
      return make(
        `Most DFA states from subset construction on a ${n}-state NFA?`,
        2 ** n,
        2 * n,
        n * n,
      );
    },
    () => {
      const n = rnd(3, 80);
      return make(`How many prefixes (including ε) has a string of length ${n}?`, n + 1, n, n - 1);
    },
  ],
  "CSC 455": [
    () => {
      const p = rnd(16, 30);
      return make(
        `Usable host addresses in a /${p} IPv4 subnet?`,
        2 ** (32 - p) - 2,
        2 ** (32 - p),
        2 ** (31 - p) - 2,
      );
    },
    () => {
      const n = rnd(2, 254);
      return make(
        `What is the last octet ${n} in binary?`,
        n.toString(2).padStart(8, "0"),
        (n + 1).toString(2).padStart(8, "0"),
        (n - 1).toString(2).padStart(8, "0"),
      );
    },
  ],
  "PHY 101": [
    () => {
      const m = rnd(2, 20),
        a = rnd(2, 12);
      return make(
        `Force on a ${m}kg mass accelerating at ${a}m/s²?`,
        m * a + " N",
        m + a + " N",
        m * a * 10 + " N",
      );
    },
    () => {
      const u = rnd(0, 20),
        a = rnd(2, 9),
        t = rnd(2, 10);
      return make(
        `u = ${u}m/s, a = ${a}m/s², t = ${t}s. Final velocity?`,
        u + a * t + " m/s",
        a * t + u * t + " m/s",
        (u + a) * t + 1 + " m/s",
      );
    },
    () => {
      const m = 2 * rnd(1, 10),
        v = rnd(2, 15);
      return make(
        `Kinetic energy of ${m}kg moving at ${v}m/s?`,
        (m * v * v) / 2 + " J",
        m * v * v + " J",
        m * v + " J",
      );
    },
  ],
  "CHM 101": [
    () => {
      const [f, M] = pickOne([
          ["H₂O", 18],
          ["CO₂", 44],
          ["NaOH", 40],
          ["CaCO₃", 100],
          ["O₂", 32],
          ["N₂", 28],
          ["NH₃", 17],
          ["CH₄", 16],
        ]),
        n = rnd(2, 20);
      return make(`Moles in ${n * M}g of ${f} (molar mass ${M})?`, n, n + 1, n * 2);
    },
    () => {
      const z = rnd(5, 40),
        n = z + rnd(0, 8);
      return make(
        `An atom has atomic number ${z} and mass number ${z + n}. Neutrons?`,
        n,
        z,
        z + n,
      );
    },
  ],
  "PHY 103": [
    () => {
      const c = rnd(-50, 300);
      return make(`Convert ${c}°C to kelvin (use 273).`, c + 273, c - 273, c + 373);
    },
    () => {
      const m = rnd(1, 9),
        t = rnd(5, 40),
        c = pickOne([400, 900, 4200]);
      return make(
        `Heat to raise ${m}kg by ${t}K if c = ${c} J/kgK?`,
        m * c * t + " J",
        c * t + " J",
        m * c + t + " J",
      );
    },
  ],
  "MAT 141": [
    () => {
      const a = rnd(0, 9),
        b = rnd(0, 9),
        c = a + 2 * rnd(1, 6),
        d = b + 2 * rnd(1, 6);
      return make(
        `Midpoint of (${a}, ${b}) and (${c}, ${d})?`,
        `(${(a + c) / 2}, ${(b + d) / 2})`,
        `(${c - a}, ${d - b})`,
        `(${a + c}, ${b + d})`,
      );
    },
    () => {
      const [x, y, h] = pickOne([
          [3, 4, 5],
          [6, 8, 10],
          [5, 12, 13],
          [8, 15, 17],
          [9, 12, 15],
        ]),
        a = rnd(0, 20),
        b = rnd(0, 20);
      return make(`Distance from (${a}, ${b}) to (${a + x}, ${b + y})?`, h, x + y, h + 1);
    },
    () => {
      const m = rnd(2, 9),
        x = rnd(0, 9),
        y = rnd(0, 9),
        k = rnd(1, 6);
      return make(
        `Gradient of the line through (${x}, ${y}) and (${x + k}, ${y + m * k})?`,
        m,
        m * k,
        -m,
      );
    },
  ],
  "MAT 261": [
    () => {
      const n = rnd(4, 20),
        r = pickOne([2, 3]);
      let p = 1;
      for (let i = 0; i < r; i++) p *= n - i;
      return make(`What is ${n}P${r}?`, p, p / (r === 2 ? 2 : 6), n * r);
    },
    () => {
      const t = rnd(5, 30),
        r = rnd(1, t - 1);
      return make(
        `A bag has ${r} red and ${t - r} blue balls. Probability of red?`,
        `${r}/${t}`,
        `${t - r}/${t}`,
        `${r}/${t - r}`,
        `1/${t}`,
      );
    },
    () => {
      const n = pickOne([20, 40, 50, 100, 200]),
        p = rnd(1, 9);
      return make(
        `Mean of a binomial distribution with n=${n}, p=0.${p}?`,
        (n * p) / 10,
        (n * (10 - p)) / 10,
        n / p,
      );
    },
  ],
});
Object.assign(GEN, {
  "CSC 124": GEN["COS 107"],
  "CSC 132": GEN["CSC 207"],
  "MAT 102": GEN["MAT 201"],
  "CSC 322": GEN["CSC 371"],
  "CSC 324": GEN["CSC 427"],
  "PHY 102": [
    () => {
      const i = rnd(1, 12),
        r = rnd(2, 30);
      return make(
        `Current ${i}A flows through ${r} ohms. Voltage?`,
        i * r + " V",
        i + r + " V",
        i * i * r + " V",
      );
    },
    () => {
      const a = rnd(2, 40),
        b = rnd(2, 40);
      return make(
        `${a} ohm and ${b} ohm in series. Total resistance?`,
        a + b + " ohm",
        a * b + " ohm",
        Math.abs(a - b) + " ohm",
      );
    },
    () => {
      const v = pickOne([6, 12, 24, 220]),
        i = rnd(1, 10);
      return make(
        `A ${v}V appliance draws ${i}A. Power?`,
        v * i + " W",
        v + i + " W",
        v * i * 2 + " W",
      );
    },
    () => {
      const i = rnd(2, 9),
        t = rnd(5, 60);
      return make(`Charge passed by ${i}A in ${t}s?`, i * t + " C", i + t + " C", t + " C");
    },
  ],
  "CSC 204": [
    () => {
      const n = rnd(2, 12);
      return make(`How many subsets does a ${n}-element set have?`, 2 ** n, 2 * n, n * n);
    },
    () => {
      const n = rnd(3, 30);
      return make(
        `Edges in a complete graph with ${n} vertices?`,
        (n * (n - 1)) / 2,
        n * (n - 1),
        n,
      );
    },
    () => {
      const n = rnd(2, 60);
      return make(`Edges in a tree with ${n} vertices?`, n - 1, n, n + 1);
    },
    () => {
      const a = rnd(10, 40),
        b = rnd(10, 40),
        c = rnd(1, 9);
      return make(`|A| = ${a}, |B| = ${b}, |A ∩ B| = ${c}. |A ∪ B|?`, a + b - c, a + b, a + b + c);
    },
  ],
});
const microGen = [
  () => {
    const p = rnd(1, 4) * 5,
      k = rnd(1, 4);
    return make(
      `Price rises ${p}% and quantity demanded falls ${p * k}%. Elasticity (ignoring sign)?`,
      k,
      p * k,
      k + 1,
    );
  },
  () => {
    const q = rnd(10, 90),
      p = rnd(5, 40),
      c = rnd(1, p - 1);
    return make(
      `${q} units sell at ₦${p} each and cost ₦${c} each. Profit?`,
      "₦" + q * (p - c),
      "₦" + q * p,
      "₦" + q * c,
    );
  },
];
const macroGen = [
  () => {
    const [m, k] = pickOne([
      [0.5, 2],
      [0.6, 2.5],
      [0.75, 4],
      [0.8, 5],
      [0.9, 10],
    ]);
    return make(`MPC = ${m}. Simple multiplier?`, k, k + 1, k * 2);
  },
  () => {
    const c = rnd(20, 90),
      i = rnd(5, 40),
      g = rnd(5, 40),
      x = rnd(5, 30),
      m = rnd(5, 30);
    return make(
      `C=${c}, I=${i}, G=${g}, X=${x}, M=${m}. GDP by expenditure?`,
      c + i + g + x - m,
      c + i + g + x + m,
      c + i + g,
    );
  },
];
const accGen = [
  () => {
    const l = rnd(2, 90) * 1000,
      e = rnd(2, 90) * 1000;
    return make(
      `Assets ₦${l + e}, liabilities ₦${l}. Owner's equity?`,
      "₦" + e,
      "₦" + (l + e),
      "₦" + l,
    );
  },
  () => {
    const s = rnd(50, 99) * 1000,
      c = rnd(10, 49) * 1000;
    return make(
      `Sales ₦${s}, cost of sales ₦${c}. Gross profit?`,
      "₦" + (s - c),
      "₦" + (s + c),
      "₦" + c,
    );
  },
];
for (const k of ["ECO 201", "ECO 301", "ECO 401"]) GEN[k] = microGen;
for (const k of ["ECO 203", "ECO 331", "ECO 403"]) GEN[k] = macroGen;
for (const k of ["ACC 101", "ACC 201"]) GEN[k] = accGen;
for (const k of ["MAT 115", "ECO 207", "ECO 311"]) GEN[k] = GEN["MAT 101"];
for (const k of ["ECO 319"]) GEN[k] = GEN["MAT 161"];
