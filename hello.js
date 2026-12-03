console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Fern", moisture: 28 },
  { name: "ZZ Plant", moisture: 30 },
  { name: "Orchid", moisture: 45 },
];

// Dry soil has moisture below 30, so include plants only when their moisture is less than 30.
// A plant with moisture exactly 30 is not below the dry-soil threshold, so it should not need water.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));