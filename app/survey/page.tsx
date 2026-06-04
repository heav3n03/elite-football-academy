"use client";

import { useState } from "react";

export default function SurveyPage() {
  const [plan, setPlan] = useState("");

  const generatePlan = (
    position: string,
    fitness: string,
    weakness: string,
    strength: string,
    foot: string,
    days: string,
    goal: string
  ) => {

    let weeklySchedule = "";

    if (days === "3") {
      weeklySchedule =
        "Monday Training | Wednesday Training | Saturday Training";
    }

    if (days === "4") {
      weeklySchedule =
        "Monday | Tuesday | Thursday | Saturday";
    }

    if (days === "5") {
      weeklySchedule =
        "Monday | Tuesday | Thursday | Friday | Saturday";
    }

    if (days === "6") {
      weeklySchedule =
        "Monday | Tuesday | Wednesday | Thursday | Friday | Saturday";
    }

    let positionTraining = "";

    if (position === "Striker") {
      positionTraining =
        "Finishing, Off-ball movement, Weak foot shooting";
    }

    if (position === "Midfielder") {
      positionTraining =
        "Vision, Passing, Scanning, Ball retention";
    }

    if (position === "Defender") {
      positionTraining =
        "Positioning, Tackling, Aerial duels";
    }

    if (position === "Winger") {
      positionTraining =
        "Dribbling, Crossing, Acceleration";
    }

    if (position === "Goalkeeper") {
      positionTraining =
        "Shot stopping, Distribution, Positioning";
    }

    setPlan(`
PLAYER PROFILE

Position: ${position}

Preferred Foot: ${foot}

Fitness Level: ${fitness}

MAIN STRENGTH

${strength}

MAIN WEAKNESS

${weakness}

POSITION TRAINING

${positionTraining}

TRAINING DAYS

${weeklySchedule}

MAIN GOAL

${goal}
`);

  };

  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Player Assessment
      </h1>

      <div className="max-w-3xl space-y-4">

        <input
          id="name"
          placeholder="Player Name"
          className="w-full p-4 bg-gray-900 rounded"
        />

        <input
          id="age"
          placeholder="Age"
          className="w-full p-4 bg-gray-900 rounded"
        />

        <input
          id="height"
          placeholder="Height (cm)"
          className="w-full p-4 bg-gray-900 rounded"
        />

        <input
          id="weight"
          placeholder="Weight (kg)"
          className="w-full p-4 bg-gray-900 rounded"
        />

        <select
          id="position"
          className="w-full p-4 bg-gray-900 rounded"
        >
          <option>Striker</option>
          <option>Midfielder</option>
          <option>Defender</option>
          <option>Winger</option>
          <option>Goalkeeper</option>
        </select>

        <select
          id="fitness"
          className="w-full p-4 bg-gray-900 rounded"
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <input
          id="strength"
          placeholder="Biggest Strength"
          className="w-full p-4 bg-gray-900 rounded"
        />

        <input
          id="weakness"
          placeholder="Biggest Weakness"
          className="w-full p-4 bg-gray-900 rounded"
        />

        <select
          id="foot"
          className="w-full p-4 bg-gray-900 rounded"
        >
          <option>Right Footed</option>
          <option>Left Footed</option>
          <option>Two Footed</option>
        </select>

        <select
          id="days"
          className="w-full p-4 bg-gray-900 rounded"
        >
          <option>3</option>
          <option>4</option>
          <option>5</option>
          <option>6</option>
        </select>

        <input
          id="goal"
          placeholder="Main Goal"
          className="w-full p-4 bg-gray-900 rounded"
        />
<h2 className="text-2xl font-bold mt-8">
  Skill Ratings (1-10)
</h2>

<input
  id="shooting"
  placeholder="Shooting (1-10)"
  className="w-full p-4 bg-gray-900 rounded"
/>

<input
  id="passing"
  placeholder="Passing (1-10)"
  className="w-full p-4 bg-gray-900 rounded"
/>

<input
  id="dribbling"
  placeholder="Dribbling (1-10)"
  className="w-full p-4 bg-gray-900 rounded"
/>

<input
  id="vision"
  placeholder="Vision (1-10)"
  className="w-full p-4 bg-gray-900 rounded"
/>

<input
  id="fitnessScore"
  placeholder="Fitness (1-10)"
  className="w-full p-4 bg-gray-900 rounded"
/>
        <button
          onClick={() => {

            const position = (
              document.getElementById(
                "position"
              ) as HTMLSelectElement
            ).value;

            const fitness = (
              document.getElementById(
                "fitness"
              ) as HTMLSelectElement
            ).value;

            const weakness = (
              document.getElementById(
                "weakness"
              ) as HTMLInputElement
            ).value;

            const strength = (
              document.getElementById(
                "strength"
              ) as HTMLInputElement
            ).value;

            const foot = (
              document.getElementById(
                "foot"
              ) as HTMLSelectElement
            ).value;

            const days = (
              document.getElementById(
                "days"
              ) as HTMLSelectElement
            ).value;

            const goal = (
              document.getElementById(
                "goal"
              ) as HTMLInputElement
            ).value;
const shooting = (
  document.getElementById(
    "shooting"
  ) as HTMLInputElement
).value;

const passing = (
  document.getElementById(
    "passing"
  ) as HTMLInputElement
).value;

const dribbling = (
  document.getElementById(
    "dribbling"
  ) as HTMLInputElement
).value;

const vision = (
  document.getElementById(
    "vision"
  ) as HTMLInputElement
).value;

const fitnessScore = (
  document.getElementById(
    "fitnessScore"
  ) as HTMLInputElement
).value;
            localStorage.setItem(
              "playerPosition",
              position
            );

            localStorage.setItem(
              "playerFitness",
              fitness
            );

            localStorage.setItem(
              "playerWeakness",
              weakness
            );

            localStorage.setItem(
              "playerStrength",
              strength
            );

            localStorage.setItem(
              "playerFoot",
              foot
            );

            localStorage.setItem(
              "playerDays",
              days
            );

            localStorage.setItem(
              "playerGoal",
              goal
            );
localStorage.setItem(
  "shooting",
  shooting
);

localStorage.setItem(
  "passing",
  passing
);

localStorage.setItem(
  "dribbling",
  dribbling
);

localStorage.setItem(
  "vision",
  vision
);

localStorage.setItem(
  "fitnessScore",
  fitnessScore
);
            generatePlan(
              position,
              fitness,
              weakness,
              strength,
              foot,
              days,
              goal
            );
          }}
          className="bg-white text-black px-8 py-4 rounded font-bold"
        >
          Generate Training Plan
        </button>

        {plan && (
          <div className="bg-gray-900 p-6 rounded mt-6 whitespace-pre-line">

            <h2 className="text-2xl font-bold mb-3">
              Your Training Plan
            </h2>

            <p>{plan}</p>

          </div>
        )}

      </div>

    </main>
  );
}