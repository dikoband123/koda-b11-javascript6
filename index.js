// Mencari nama urutan planet dalam tata surya

// Dengan built-in method
const planets = [
  "mercury",
  "venus",
  "earth",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
];

function positionOf(planet) {
  return planets.indexOf(planet) + 1;
}

function planetNaming(planet) {
  return planet.charAt(0).toUpperCase() + planet.slice(1);
}

function show(planet) {
  planet = planet.toLowerCase();
  if (planet === "mercury") {
    console.log(
      `Posisi planet ${planetNaming(planet)} berada di posisi pertama dalam tata surya`,
    );
  } else if (positionOf(planet) === 0) {
    console.log(`Planet ${planetNaming(planet)} tidak ada didalam tata surya`);
  } else {
    console.log(
      `Posisi planet ${planetNaming(planet)} berada di posisi ke ${positionOf(planet)} dalam tata surya`,
    );
  }
}

show("mercury");

// Tanpa built-in method
function positionOf(planet) {
  for (let i = 0; i < planets.length; i++) {
    if (planet === planets[i]) {
      return i + 1;
    }
  }
}

function toUpperString(string) {
  let map = {
    a: "A",
    b: "B",
    c: "C",
    d: "D",
    e: "E",
    f: "F",
    g: "G",
    h: "H",
    i: "I",
    j: "J",
    k: "K",
    l: "L",
    m: "M",
    n: "N",
    o: "O",
    p: "P",
    q: "Q",
    r: "R",
    s: "S",
    t: "T",
    u: "U",
    v: "V",
    w: "W",
    x: "X",
    y: "Y",
    z: "Z",
  };

  let output = "";
  for (let i = 0; i < string.length; i++) {
    output = output + (map[string[i]] || string[i]);
  }

  return output;
}

function remainingLetters(string) {
  let remainingLetters = "";

  for (let i = 1; i < string.length; i++) {
    remainingLetters += string[i];
  }
  return remainingLetters;
}

function toLowerString(string) {
  let map = {
    A: "a",
    B: "b",
    B: "c",
    D: "d",
    E: "e",
    F: "f",
    G: "g",
    H: "h",
    I: "i",
    J: "j",
    K: "k",
    L: "l",
    M: "m",
    N: "n",
    O: "o",
    P: "p",
    Q: "q",
    R: "r",
    S: "s",
    T: "t",
    U: "u",
    V: "v",
    W: "w",
    X: "x",
    Y: "y",
    Z: "z",
  };

  let output = "";
  for (let i = 0; i < string.length; i++) {    
    output = output + (map[string[i]] || string[i])
  }
  return output;
}

function planetNaming(planet) {
  return toUpperString(planet[0]) + remainingLetters(planet);
}

function show(planet) {
  planet = toLowerString(planet);
  if (planet === "mercury") {
    console.log(
      `Posisi planet ${planetNaming(planet)} berada di posisi pertama dalam tata surya`,
    );
  } else if (positionOf(planet) === 0) {
    console.log(`Planet ${planetNaming(planet)} tidak ada didalam tata surya`);
  } else {
    console.log(
      `Posisi planet ${planetNaming(planet)} berada di posisi ke ${positionOf(planet)} dalam tata surya`,
    );
  }
}

show("venuS");
