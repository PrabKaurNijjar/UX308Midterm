// src/components/App.jsx
import React, { useState } from "react";
import {
  coinTotal,
  fToC,
  cubeVolume,
  gymCost,
  earthquakeDamage
} from "../midterm.js";

function Section({ title, children }) {
  return (
    <div
      style={{
        padding: 12,
        border: "1px solid #ddd",
        borderRadius: 10,
        marginBottom: 12
      }}
    >
      <h2 style={{ margin: "0 0 8px 0" }}>{title}</h2>
      {children}
    </div>
  );
}

export default function App() {
  const [nickels, setNickels] = useState(0);
  const [dimes, setDimes] = useState(0);
  const [quarters, setQuarters] = useState(0);
  const [loonies, setLoonies] = useState(0);
  const [toonies, setToonies] = useState(0);

  const [f, setF] = useState(70);
  const [edge, setEdge] = useState(2);

  const [baseCost, setBaseCost] = useState(100);
  const [friends, setFriends] = useState(1);

  const [intensity, setIntensity] = useState(5.2);

  return (
    <div style={{ maxWidth: 720, margin: "24px auto", fontFamily: "system-ui, Arial" }}>
      <h1>UX 308 Midterm Visual Tests</h1>

      <Section title="1 Coin total in dollars">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <label>
            Nickels
            <input type="number" value={nickels} onChange={(e) => setNickels(Number(e.target.value))} />
          </label>
          <label>
            Dimes
            <input type="number" value={dimes} onChange={(e) => setDimes(Number(e.target.value))} />
          </label>
          <label>
            Quarters
            <input type="number" value={quarters} onChange={(e) => setQuarters(Number(e.target.value))} />
          </label>
          <label>
            Loonies
            <input type="number" value={loonies} onChange={(e) => setLoonies(Number(e.target.value))} />
          </label>
          <label>
            Toonies
            <input type="number" value={toonies} onChange={(e) => setToonies(Number(e.target.value))} />
          </label>
        </div>
        <p>
          Total: <strong>${coinTotal(nickels, dimes, quarters, loonies, toonies).toFixed(2)}</strong>
        </p>
      </Section>

      <Section title="2 Fahrenheit to Celsius">
        <label>
          Fahrenheit
          <input type="number" value={f} onChange={(e) => setF(Number(e.target.value))} />
        </label>
        <p>
          Celsius: <strong>{fToC(f).toFixed(2)}</strong>
        </p>
        <p>Try 32, 212, 70</p>
      </Section>

      <Section title="3 Cube volume">
        <label>
          Edge length (meters)
          <input type="number" value={edge} onChange={(e) => setEdge(Number(e.target.value))} />
        </label>
        <p>
          Volume (cubic meters): <strong>{cubeVolume(edge).toFixed(3)}</strong>
        </p>
        <p>Try 1, 2, 0.5</p>
      </Section>

      <Section title="4 Gym membership cost with friend discount">
        <label>
          Base cost
          <input type="number" value={baseCost} onChange={(e) => setBaseCost(Number(e.target.value))} />
        </label>
        <br />
        <label>
          Friends signed up
          <input type="number" value={friends} onChange={(e) => setFriends(Number(e.target.value))} />
        </label>
        <p>
          Final cost: <strong>${gymCost(baseCost, friends).toFixed(2)}</strong>
        </p>
        <p>Try friends 1, 2, 3, 4</p>
      </Section>

      <Section title="5 Earthquake damage level">
        <label>
          Richter intensity
          <input type="number" step="0.1" value={intensity} onChange={(e) => setIntensity(Number(e.target.value))} />
        </label>
        <p>
          Result: <strong>{earthquakeDamage(intensity)}</strong>
        </p>
        <p>Try 4.9, 5.2, 6.0, 7.0, 7.5</p>
      </Section>
    </div>
  );
}
