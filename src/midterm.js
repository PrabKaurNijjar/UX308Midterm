// src/midterm.js

export function coinTotal(nickels, dimes, quarters, loonies, toonies) {
  const n = Number(nickels);
  const d = Number(dimes);
  const q = Number(quarters);
  const l = Number(loonies);
  const t = Number(toonies);

  return n * 0.05 + d * 0.1 + q * 0.25 + l * 1.0 + t * 2.0;
}

export function fToC(fahrenheit) {
  const f = Number(fahrenheit);
  return (f - 32) * (5 / 9);
}

export function cubeVolume(edgeMeters) {
  const e = Number(edgeMeters);
  return e * e * e;
}

export function gymCost(cost, friends) {
  const base = Number(cost);
  const f = Number(friends);

  let discount = 0;
  if (f === 1) discount = 0.05;
  else if (f === 2) discount = 0.1;
  else if (f >= 3) discount = 0.15;

  return base * (1 - discount);
}

export function earthquakeDamage(intensity) {
  const n = Number(intensity);

  if (n < 5) return "Little or no damage";
  if (n < 5.5) return "Some damage";
  if (n < 6.5) return "Serious damage: walls may crack or fall";
  if (n < 7.5) return "Disaster: buildings may collapse";
  return "Catastrophe: most buildings destroyed";
}
