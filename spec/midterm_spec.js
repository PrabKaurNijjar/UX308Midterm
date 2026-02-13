// spec/midterm_spec.js

describe("UX308 Midterm functions", () => {
  let coinTotal, fToC, cubeVolume, gymCost, earthquakeDamage;

  beforeAll(async () => {
    const mod = await import("../src/midterm.js");
    coinTotal = mod.coinTotal;
    fToC = mod.fToC;
    cubeVolume = mod.cubeVolume;
    gymCost = mod.gymCost;
    earthquakeDamage = mod.earthquakeDamage;
  });

  it("coinTotal tests including 0", () => {
    expect(coinTotal(0, 0, 0, 0, 0)).toBeCloseTo(0, 6);
    expect(coinTotal(1, 0, 0, 0, 0)).toBeCloseTo(0.05, 6);
    expect(coinTotal(2, 3, 4, 1, 1)).toBeCloseTo(4.4, 6);
  });

  it("fToC tests freezing boiling room temp", () => {
    expect(fToC(32)).toBeCloseTo(0, 6);
    expect(fToC(212)).toBeCloseTo(100, 6);
    expect(fToC(70)).toBeCloseTo(21.111111, 5);
  });

  it("cubeVolume tests at least 3 volumes", () => {
    expect(cubeVolume(1)).toBeCloseTo(1, 6);
    expect(cubeVolume(2)).toBeCloseTo(8, 6);
    expect(cubeVolume(0.5)).toBeCloseTo(0.125, 6);
  });

  it("gymCost tests 1, 2, 3, and 4 friends", () => {
    expect(gymCost(100, 1)).toBeCloseTo(95, 6);
    expect(gymCost(100, 2)).toBeCloseTo(90, 6);
    expect(gymCost(100, 3)).toBeCloseTo(85, 6);
    expect(gymCost(100, 4)).toBeCloseTo(85, 6);
  });

  it("earthquakeDamage tests all categories", () => {
    expect(earthquakeDamage(4.9)).toBe("Little or no damage");
    expect(earthquakeDamage(5.2)).toBe("Some damage");
    expect(earthquakeDamage(6.0)).toBe("Serious damage: walls may crack or fall");
    expect(earthquakeDamage(7.0)).toBe("Disaster: buildings may collapse");
    expect(earthquakeDamage(7.5)).toBe("Catastrophe: most buildings destroyed");
  });
});
