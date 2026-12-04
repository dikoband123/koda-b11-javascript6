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

show("VENUS");

