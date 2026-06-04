"use client";

import { useState } from "react";

export default function AssessmentPage() {

  const [shotsOnTarget, setShotsOnTarget] =
    useState("");

  const [wallPasses, setWallPasses] =
    useState("");

  const [sprintTime, setSprintTime] =
    useState("");

  const [dribbleTime, setDribbleTime] =
    useState("");

  const [fitnessRun, setFitnessRun] =
    useState("");

  const saveAssessment = () => {

    localStorage.setItem(
      "shotsOnTarget",
      shotsOnTarget
    );

    localStorage.setItem(
      "wallPasses",
      wallPasses
    );

    localStorage.setItem(
      "sprintTime",
      sprintTime
    );

    localStorage.setItem(
      "dribbleTime",
      dribbleTime
    );

    localStorage.setItem(
      "fitnessRun",
      fitnessRun
    );

    localStorage.setItem(
      "lastAssessmentDate",
      new Date().toLocaleDateString()
    );

    alert(
      "Assessment Saved Successfully"
    );

  };

  return (

    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-4">
        Weekly Assessment
      </h1>

      <p className="text-gray-400 mb-10">
        Complete these tests honestly to receive
        better football development recommendations.
      </p>

      <div className="max-w-2xl space-y-8">

        <div className="bg-gray-900 p-6 rounded-lg">

          <h2 className="text-2xl font-bold mb-3">
            Shooting Test
          </h2>

          <p className="mb-3">
            How many shots hit the target out of 20?
          </p>

          <input
            type="number"
            value={shotsOnTarget}
            onChange={(e) =>
              setShotsOnTarget(
                e.target.value
              )
            }
            className="w-full p-3 text-black rounded"
          />

        </div>

        <div className="bg-gray-900 p-6 rounded-lg">

          <h2 className="text-2xl font-bold mb-3">
            Passing Test
          </h2>

          <p className="mb-3">
            Successful wall passes out of 100?
          </p>

          <input
            type="number"
            value={wallPasses}
            onChange={(e) =>
              setWallPasses(
                e.target.value
              )
            }
            className="w-full p-3 text-black rounded"
          />

        </div>

        <div className="bg-gray-900 p-6 rounded-lg">

          <h2 className="text-2xl font-bold mb-3">
            Sprint Test
          </h2>

          <p className="mb-3">
            30 metre sprint time (seconds)
          </p>

          <input
            type="number"
            value={sprintTime}
            onChange={(e) =>
              setSprintTime(
                e.target.value
              )
            }
            className="w-full p-3 text-black rounded"
          />

        </div>

        <div className="bg-gray-900 p-6 rounded-lg">

          <h2 className="text-2xl font-bold mb-3">
            Dribbling Test
          </h2>

          <p className="mb-3">
            Cone course time (seconds)
          </p>

          <input
            type="number"
            value={dribbleTime}
            onChange={(e) =>
              setDribbleTime(
                e.target.value
              )
            }
            className="w-full p-3 text-black rounded"
          />

        </div>

        <div className="bg-gray-900 p-6 rounded-lg">

          <h2 className="text-2xl font-bold mb-3">
            Fitness Test
          </h2>

          <p className="mb-3">
            1 km run time (minutes)
          </p>

          <input
            type="number"
            value={fitnessRun}
            onChange={(e) =>
              setFitnessRun(
                e.target.value
              )
            }
            className="w-full p-3 text-black rounded"
          />

        </div>

        <button
          onClick={saveAssessment}
          className="bg-white text-black px-8 py-4 rounded-lg font-bold hover:bg-gray-200 transition"
        >

          Save Assessment

        </button>

      </div>

    </main>

  );

}