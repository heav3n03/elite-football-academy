"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WeeklyTrainingPlan from "@/components/WeeklyTrainingPlan";
type Mission = {
  id: number;
  name: string;
  xp: number;
  completed: boolean;
};

export default function DashboardPage() {
  const [overall, setOverall] = useState(70);
  const [technical, setTechnical] = useState(70);
  const [physical, setPhysical] = useState(70);
  const [mental, setMental] = useState(70);

  const [position, setPosition] = useState("");

  const [shooting, setShooting] = useState(50);
  const [passing, setPassing] = useState(50);
  const [dribbling, setDribbling] = useState(50);
  const [vision, setVision] = useState(50);
  const [fitnessSkill, setFitnessSkill] = useState(50);

  const [focusAreas, setFocusAreas] = useState<string[]>([]);
  const [weakness, setWeakness] =
  useState("");
const [
  lastAssessment,
  setLastAssessment
] = useState("");
  const [openMission, setOpenMission] =
  useState<number | null>(null);

  const [xp, setXp] = useState(() => {
  if (typeof window !== "undefined") {
    return Number(
      localStorage.getItem("xp")
    ) || 0;
  }

  return 0;
});
  const [level, setLevel] = useState(1);
  const [streak] = useState(0);

  const [missions, setMissions] =
  useState<Mission[]>(() => {

    if (
      typeof window !==
      "undefined"
    ) {

      const saved =
        localStorage.getItem(
          "missions"
        );

      if (saved) {
        return JSON.parse(saved);
      }

    }

    return [
      {
        id: 1,
        name: "100 Wall Passes",
        xp: 25,
        completed: false,
      },

      {
        id: 2,
        name: "50 Weak Foot Shots",
        xp: 40,
        completed: false,
      },

      {
        id: 3,
        name: "15 Minute Sprint Session",
        xp: 35,
        completed: false,
      },

      {
        id: 4,
        name: "Watch Training Tutorial",
        xp: 20,
        completed: false,
      },

      {
        id: 5,
        name: "Complete Match Analysis",
        xp: 50,
        completed: false,
      },

    ];

  }); useState<Mission[]>([
    {
      id: 1,
      name: "100 Wall Passes",
      xp: 25,
      completed: false,
    },
    {
      id: 2,
      name: "50 Weak Foot Shots",
      xp: 40,
      completed: false,
    },
    {
      id: 3,
      name: "15 Minute Sprint Session",
      xp: 35,
      completed: false,
    },
    {
      id: 4,
      name: "Watch Training Tutorial",
      xp: 20,
      completed: false,
    },
    {
      id: 5,
      name: "Complete Match Analysis",
      xp: 50,
      completed: false,
    },
  ]);
const toggleMission = (
  id: number
) => {

  if (
    openMission === id
  ) {

    setOpenMission(null);

  }

  else {

    setOpenMission(id);

  }

};
  const completeMission = (id: number) => {
    const updated = missions.map((mission) => {
      if (
        mission.id === id &&
        !mission.completed
      ) {
        setXp(
          (currentXp) =>
            currentXp + mission.xp
        );

        return {
          ...mission,
          completed: true,
        };
      }

      return mission;
    });

    setMissions(updated);
  };

  useEffect(() => {
    const calculatedLevel =
      Math.floor(xp / 100) + 1;

    setLevel(calculatedLevel);
  }, [xp]);
  useEffect(() => {
  const calculatedLevel =
    Math.floor(xp / 100) + 1;

  setLevel(calculatedLevel);
}, [xp]);
useEffect(() => {
  localStorage.setItem(
    "xp",
    xp.toString()
  );
}, [xp]);
  useEffect(() => {
    const storedPosition =
      localStorage.getItem("playerPosition") || "";

    setPosition(storedPosition);
const assessmentDate =
  localStorage.getItem(
    "lastAssessmentDate"
  ) || "";

setLastAssessment(
  assessmentDate
);
    const shootingValue =
      Number(localStorage.getItem("shooting")) || 5;

    const passingValue =
      Number(localStorage.getItem("passing")) || 5;

    const dribblingValue =
      Number(localStorage.getItem("dribbling")) || 5;

    const visionValue =
      Number(localStorage.getItem("vision")) || 5;

    const fitnessValue =
      Number(localStorage.getItem("fitnessScore")) || 5;

    setShooting(shootingValue * 10);
    setPassing(passingValue * 10);
    setDribbling(dribblingValue * 10);
    setVision(visionValue * 10);
    setFitnessSkill(fitnessValue * 10);

    let technicalScore =
      (
        shootingValue +
        passingValue +
        dribblingValue
      ) / 3;

    let mentalScore =
      visionValue;

    let physicalScore =
      fitnessValue;

    if (storedPosition === "Striker") {
      technicalScore += 1;
    }

    if (storedPosition === "Midfielder") {
      technicalScore += 0.5;
      mentalScore += 1;
    }

    if (storedPosition === "Defender") {
      physicalScore += 1;
    }

    if (storedPosition === "Winger") {
      technicalScore += 1;
      physicalScore += 0.5;
    }

    if (storedPosition === "Goalkeeper") {
      mentalScore += 1;
    }

    let overallScore = 0;

    if (storedPosition === "Striker") {
      overallScore =
        shootingValue * 0.4 +
        dribblingValue * 0.2 +
        fitnessValue * 0.2 +
        visionValue * 0.2;
    }

    else if (
      storedPosition === "Midfielder"
    ) {
      overallScore =
        passingValue * 0.3 +
        visionValue * 0.3 +
        dribblingValue * 0.2 +
        fitnessValue * 0.2;
    }

    else if (
      storedPosition === "Defender"
    ) {
      overallScore =
        fitnessValue * 0.3 +
        visionValue * 0.25 +
        passingValue * 0.15 +
        dribblingValue * 0.1 +
        shootingValue * 0.2;
    }

    else if (
      storedPosition === "Winger"
    ) {
      overallScore =
        dribblingValue * 0.4 +
        shootingValue * 0.2 +
        fitnessValue * 0.2 +
        visionValue * 0.2;
    }

    else if (
      storedPosition === "Goalkeeper"
    ) {
      overallScore =
        visionValue * 0.4 +
        fitnessValue * 0.4 +
        passingValue * 0.2;
    }

    else {
      overallScore =
        (
          technicalScore +
          mentalScore +
          physicalScore
        ) / 3;
    }

    setTechnical(
      Math.min(
        Math.round(technicalScore * 10),
        100
      )
    );

    setMental(
      Math.min(
        Math.round(mentalScore * 10),
        100
      )
    );

    setPhysical(
      Math.min(
        Math.round(physicalScore * 10),
        100
      )
    );

    setOverall(
      Math.min(
        Math.round(overallScore * 10),
        100
      )
    );

    const skills = [
      {
        name: "Shooting",
        value: shootingValue,
      },
      {
        name: "Passing",
        value: passingValue,
      },
      {
        name: "Dribbling",
        value: dribblingValue,
      },
      {
        name: "Vision",
        value: visionValue,
      },
      {
        name: "Fitness",
        value: fitnessValue,
      },
    ];

    skills.sort(
      (a, b) => a.value - b.value
    );

    const weakestSkill =
      skills[0].name;
      setWeakness(
  weakestSkill
);

let generatedMissions: Mission[] = [];

    if (weakestSkill === "Shooting") {
      setFocusAreas([
        "Finishing Drills",
        "Weak Foot Shooting",
        "First Time Finishing",
      ]);
    }

    else if (
      weakestSkill === "Passing"
    ) {
      setFocusAreas([
        "Wall Passing",
        "One Touch Passing",
        "Passing Accuracy",
      ]);
    }

    else if (
      weakestSkill === "Dribbling"
    ) {
      setFocusAreas([
        "Cone Dribbling",
        "1v1 Moves",
        "Ball Mastery",
      ]);
    }

    else if (
      weakestSkill === "Vision"
    ) {
      setFocusAreas([
        "Scanning Drills",
        "Decision Making",
        "Spatial Awareness",
      ]);
    }

    else {
      setFocusAreas([
        "Sprint Training",
        "Endurance Work",
        "Recovery Sessions",
      ]);
    }
if (weakestSkill === "Shooting") {

  generatedMissions = [

    {
      id: 1,
      name: "100 Finishing Reps",
      xp: 40,
      completed: false,
    },

    {
      id: 2,
      name: "Weak Foot Shooting",
      xp: 50,
      completed: false,
    },

    {
      id: 3,
      name: "First Time Finishing",
      xp: 60,
      completed: false,
    },

  ];

}

else if (
  weakestSkill === "Passing"
) {

  generatedMissions = [

    {
      id: 1,
      name: "150 Wall Passes",
      xp: 40,
      completed: false,
    },

    {
      id: 2,
      name: "One Touch Passing",
      xp: 50,
      completed: false,
    },

    {
      id: 3,
      name: "Passing Accuracy Challenge",
      xp: 60,
      completed: false,
    },

  ];

}

else if (
  weakestSkill === "Dribbling"
) {

  generatedMissions = [

    {
      id: 1,
      name: "Cone Dribbling Circuit",
      xp: 40,
      completed: false,
    },

    {
      id: 2,
      name: "1v1 Moves Practice",
      xp: 50,
      completed: false,
    },

    {
      id: 3,
      name: "Ball Mastery Session",
      xp: 60,
      completed: false,
    },

  ];

}

else if (
  weakestSkill === "Vision"
) {

  generatedMissions = [

    {
      id: 1,
      name: "Scanning Drill",
      xp: 40,
      completed: false,
    },

    {
      id: 2,
      name: "Decision Making Exercise",
      xp: 50,
      completed: false,
    },

    {
      id: 3,
      name: "Spatial Awareness Challenge",
      xp: 60,
      completed: false,
    },

  ];

}

else {

  generatedMissions = [

    {
      id: 1,
      name: "Sprint Session",
      xp: 40,
      completed: false,
    },

    {
      id: 2,
      name: "Endurance Run",
      xp: 50,
      completed: false,
    },

    {
      id: 3,
      name: "Recovery Session",
      xp: 60,
      completed: false,
    },

  ];

}
setMissions(
  generatedMissions
);
  }, []);
const playerTitle =
  level >= 25
    ? "can take on vinayak in any football fundamnetal"

    : level >= 15
    ? "pro"

    : level >= 10
    ? "noob destroyer"

    : level >= 5
    ? "mastering basics"

    : "Title: can beat anuj";
const badges = [];

if (xp >= 100)
  badges.push(
    "level anuj"
  );

if (xp >= 250)
  badges.push(
    "Dedicated Player"
  );

if (xp >= 500)
  badges.push(
    "Training Machine"
  );

if (xp >= 1000)
  badges.push(
    "Football Addict"
  );
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Player Dashboard
      </h1>
      <div className="bg-gray-900 p-6 rounded-lg mb-8">

  <h2 className="text-2xl font-bold mb-4">
    Weekly Assessment or whatever
  </h2>

  <p className="mb-4">

    {lastAssessment
      ? `Last Assessment: ${lastAssessment}`
      : "Assessment Due"}

  </p>

  <Link
    href="/assessment"
    className="bg-white text-black px-4 py-2 rounded"
  >
    {lastAssessment
      ? "Retake Assessment"
      : "Take Assessment"}
  </Link>

</div>
<p className="text-yellow-500 text-xl mb-15">

  {playerTitle}

</p>
      <div className="grid grid-cols-4 gap-6 mb-10">

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2>Level</h2>
          <p className="text-4xl font-bold">
            {level}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2>XP</h2>
          <p className="text-4xl font-bold">
            <div className="mt-3">

  <div className="w-full bg-gray-700 h-3 rounded">

    <div
      className="bg-white h-3 rounded transition-all duration-700"
      style={{
        width: `${
          (xp % 100)
        }%`,
      }}
    />

  </div>

</div>
            {xp}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2>Streak</h2>
          <p className="text-4xl font-bold">
            {streak}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2>Rank</h2>
          <p className="text-2xl font-bold">
            {level >= 20
              ? "Elite"
              : level >= 10
              ? "dehraduni"
              : "almorian"}
          </p>
        </div>

      </div>

      <div className="grid grid-cols-4 gap-6">

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2>Overall</h2>
          <p className="text-5xl font-bold">
            {overall}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2>Technical</h2>
          <p className="text-5xl font-bold">
            {technical}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2>Physical</h2>
          <p className="text-5xl font-bold">
            {physical}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2>Mental</h2>
          <p className="text-5xl font-bold">
            {mental}
          </p>
        </div>

      </div>
<WeeklyTrainingPlan
  weakness={weakness}
/>
      <h2 className="text-3xl font-bold mt-12 mb-6">
        Skill Breakdown
      </h2>

      <div className="space-y-5">

        {[
          ["Shooting", shooting],
          ["Passing", passing],
          ["Dribbling", dribbling],
          ["Vision", vision],
          ["Fitness", fitnessSkill],
        ].map(([name, value]) => (
          <div key={String(name)}>
            <p>{name} - {value}%</p>

            <div className="w-full bg-gray-800 h-5 rounded">
              <div
                className="bg-white h-5 rounded"
                style={{
                  width: `${value}%`,
                }}
              />
            </div>
          </div>
        ))}

      </div>

      <h2 className="text-3xl font-bold mt-12 mb-6">
        Recommended Focus Areas
      </h2>

      <div className="grid grid-cols-3 gap-6">

        {focusAreas.map((area) => (
          <div
            key={area}
            className="bg-gray-900 p-6 rounded"
          >
            {area}
          </div>
        ))}

      </div>

      <h2 className="text-3xl font-bold mt-12 mb-6">
        Daily Missions
      </h2>

      <div className="space-y-4">

        {missions.map((mission) => (

          <div
  key={mission.id}
  className="bg-gray-900 p-5 rounded-lg"
>

            <div
  className="cursor-pointer"
  onClick={() =>
    toggleMission(
      mission.id
    )
  }
>

  <h3 className="font-bold text-lg">
    {mission.name}
  </h3>

  <p>
    +{mission.xp} XP
  </p>

</div>
{openMission ===
  mission.id && (

  <div className="mt-4 border-t border-gray-700 pt-4">

    <p>
      Difficulty:
      almora
    </p>

    <p>
      Duration:
      15 Minutes
    </p>

    <p>
      Equipment:
      Ball + Cones
    </p>

    <div className="mt-3">

      <h4 className="font-bold">
        Instructions
      </h4>

      <ol className="list-decimal ml-5 mt-2">

        <li>
          Set up your drill area
        </li>

        <li>
          Complete all repetitions
        </li>

        <li>
          Record performance
        </li>

        <li>
          Repeat if necessary
        </li>

      </ol>

    </div>

  </div>

)}
            <button
              disabled={
                mission.completed
              }
              onClick={() =>
                completeMission(
                  mission.id
                )
              }
              className="bg-white text-black px-4 py-2 rounded"
            >
              {mission.completed
                ? "Completed"
                : "Complete"}
            </button>

          </div>

        ))}

      </div>

    </main>
  );
}
