export const patternsData = [
  {
    id: 1,
    name: "Pattern 1 - Right Triangle",
    category: "Triangles",
    description: "A standard right-angled triangle pattern made of stars.",
    defaultCode: `const lines = [];
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += "* ";
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 2,
    name: "Pattern 2 - Inverted Triangle",
    category: "Triangles",
    description: "An inverted right-angled triangle starting wide and shrinking.",
    defaultCode: `const lines = [];
for (let i = 5; i >= 1; i--) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += "* ";
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 3,
    name: "Pattern 3 - Number Triangle",
    category: "Numbers",
    description: "A right triangle where each row counts from 1 up to the row number.",
    defaultCode: `const lines = [];
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += j + " ";
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 4,
    name: "Pattern 4 - Repeated Number Triangle",
    category: "Numbers",
    description: "A right triangle where each row repeats the current row index number.",
    defaultCode: `const lines = [];
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += i + " ";
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 5,
    name: "Pattern 5 - Square Pattern",
    category: "Squares",
    description: "A solid grid of stars of equal width and height.",
    defaultCode: `const lines = [];
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= 5; j++) {
    row += "* ";
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 6,
    name: "Pattern 6 - Hollow Square",
    category: "Squares",
    description: "A square outline built of stars, hollow in the center.",
    defaultCode: `const lines = [];
const size = 5;
for (let i = 1; i <= size; i++) {
  let row = "";
  for (let j = 1; j <= size; j++) {
    if (i === 1 || i === size || j === 1 || j === size) {
      row += "* ";
    } else {
      row += "  ";
    }
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 7,
    name: "Pattern 7 - Pyramid Pattern",
    category: "Pyramids",
    description: "A centered star pyramid structure.",
    defaultCode: `const lines = [];
const n = 5;
for (let i = 1; i <= n; i++) {
  let row = "";
  // Add leading spaces
  for (let j = 1; j <= n - i; j++) {
    row += " ";
  }
  // Add stars with spaces
  for (let k = 1; k <= i; k++) {
    row += "* ";
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 8,
    name: "Pattern 8 - Inverted Pyramid",
    category: "Pyramids",
    description: "An inverted centered star pyramid.",
    defaultCode: `const lines = [];
const n = 5;
for (let i = n; i >= 1; i--) {
  let row = "";
  // Add leading spaces
  for (let j = 1; j <= n - i; j++) {
    row += " ";
  }
  // Add stars
  for (let k = 1; k <= i; k++) {
    row += "* ";
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 9,
    name: "Pattern 9 - Diamond Pattern",
    category: "Diamonds",
    description: "A complete diamond shape formed by combining a normal and inverted pyramid.",
    defaultCode: `const lines = [];
const n = 5;
// Upper half (Pyramid)
for (let i = 1; i <= n; i++) {
  let row = "";
  for (let j = 1; j <= n - i; j++) row += " ";
  for (let k = 1; k <= i; k++) row += "* ";
  lines.push(row);
}
// Lower half (Inverted Pyramid)
for (let i = n - 1; i >= 1; i--) {
  let row = "";
  for (let j = 1; j <= n - i; j++) row += " ";
  for (let k = 1; k <= i; k++) row += "* ";
  lines.push(row);
}
return lines;`
  },
  {
    id: 10,
    name: "Pattern 10 - Hollow Diamond",
    category: "Diamonds",
    description: "A diamond shape outlined by stars, hollow in the center.",
    defaultCode: `const lines = [];
const n = 5;
// Upper part
for (let i = 1; i <= n; i++) {
  let row = "";
  for (let j = 1; j <= n - i; j++) row += " ";
  for (let k = 1; k <= 2 * i - 1; k++) {
    if (k === 1 || k === 2 * i - 1) {
      row += "*";
    } else {
      row += " ";
    }
  }
  lines.push(row);
}
// Lower part
for (let i = n - 1; i >= 1; i--) {
  let row = "";
  for (let j = 1; j <= n - i; j++) row += " ";
  for (let k = 1; k <= 2 * i - 1; k++) {
    if (k === 1 || k === 2 * i - 1) {
      row += "*";
    } else {
      row += " ";
    }
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 11,
    name: "Pattern 11 - Floyd's Triangle",
    category: "Numbers",
    description: "A right triangle filled with continuous incrementing numbers.",
    defaultCode: `const lines = [];
let num = 1;
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += num + " ";
    num++;
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 12,
    name: "Pattern 12 - Pascal's Triangle",
    category: "Numbers",
    description: "A triangular array of mathematical binomial coefficients.",
    defaultCode: `const lines = [];
const n = 5;
for (let i = 0; i < n; i++) {
  let row = "";
  // Centering spaces
  for (let s = 0; s < n - i - 1; s++) row += " ";
  let val = 1;
  for (let j = 0; j <= i; j++) {
    row += val + " ";
    val = (val * (i - j)) / (j + 1);
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 13,
    name: "Pattern 13 - Left-Facing Triangle",
    category: "Triangles",
    description: "A right-angled triangle that is mirrored to face the left side.",
    defaultCode: `const lines = [];
const n = 5;
for (let i = 1; i <= n; i++) {
  let row = "";
  for (let j = 1; j <= n - i; j++) {
    row += "  ";
  }
  for (let k = 1; k <= i; k++) {
    row += "* ";
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 14,
    name: "Pattern 14 - Butterfly Pattern",
    category: "Advanced",
    description: "A symmetrical pattern resembling butterfly wings.",
    defaultCode: `const lines = [];
const n = 4;
// Upper part
for (let i = 1; i <= n; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) row += "*";
  for (let j = 1; j <= 2 * (n - i); j++) row += " ";
  for (let j = 1; j <= i; j++) row += "*";
  lines.push(row);
}
// Lower part
for (let i = n; i >= 1; i--) {
  let row = "";
  for (let j = 1; j <= i; j++) row += "*";
  for (let j = 1; j <= 2 * (n - i); j++) row += " ";
  for (let j = 1; j <= i; j++) row += "*";
  lines.push(row);
}
return lines;`
  },
  {
    id: 15,
    name: "Pattern 15 - Hourglass Pattern",
    category: "Advanced",
    description: "An hourglass outline shape using centered rows of stars.",
    defaultCode: `const lines = [];
const n = 5;
// Upper part (Inverted Pyramid)
for (let i = n; i >= 1; i--) {
  let row = "";
  for (let j = 0; j < n - i; j++) row += " ";
  for (let k = 0; k < i; k++) row += "* ";
  lines.push(row);
}
// Lower part (Pyramid)
for (let i = 2; i <= n; i++) {
  let row = "";
  for (let j = 0; j < n - i; j++) row += " ";
  for (let k = 0; k < i; k++) row += "* ";
  lines.push(row);
}
return lines;`
  },
  {
    id: 16,
    name: "Pattern 16 - Checkerboard Pattern",
    category: "Grids",
    description: "An alternating grid of star (*) and hash (#) symbols.",
    defaultCode: `const lines = [];
const size = 6;
for (let i = 0; i < size; i++) {
  let row = "";
  for (let j = 0; j < size; j++) {
    if ((i + j) % 2 === 0) {
      row += "* ";
    } else {
      row += "# ";
    }
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 17,
    name: "Pattern 17 - Binary Triangle",
    category: "Numbers",
    description: "A right triangle filled with alternating 1 and 0 binary characters.",
    defaultCode: `const lines = [];
for (let i = 1; i <= 5; i++) {
  let row = "";
  let val = i % 2;
  for (let j = 1; j <= i; j++) {
    row += val + " ";
    val = val === 1 ? 0 : 1;
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 18,
    name: "Pattern 18 - Alphabet Pyramid",
    category: "Letters",
    description: "A centered star pyramid populated by sequential alphabet characters.",
    defaultCode: `const lines = [];
const n = 5;
for (let i = 1; i <= n; i++) {
  let row = "";
  for (let j = 1; j <= n - i; j++) {
    row += " ";
  }
  for (let k = 1; k <= i; k++) {
    const char = String.fromCharCode(64 + k);
    row += char + " ";
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 19,
    name: "Pattern 19 - X-Shape Pattern",
    category: "Advanced",
    description: "A square area outline where only the diagonals are rendered with stars.",
    defaultCode: `const lines = [];
const size = 5;
for (let i = 1; i <= size; i++) {
  let row = "";
  for (let j = 1; j <= size; j++) {
    if (i === j || i + j === size + 1) {
      row += "*";
    } else {
      row += " ";
    }
  }
  lines.push(row);
}
return lines;`
  },
  {
    id: 20,
    name: "Pattern 20 - Cross / Plus Sign",
    category: "Advanced",
    description: "A grid outline where only the central row and column display stars.",
    defaultCode: `const lines = [];
const size = 5;
const mid = Math.ceil(size / 2);
for (let i = 1; i <= size; i++) {
  let row = "";
  for (let j = 1; j <= size; j++) {
    if (i === mid || j === mid) {
      row += "* ";
    } else {
      row += "  ";
    }
  }
  lines.push(row);
}
return lines;`
  }
];
