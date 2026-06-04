type Props = {
  weakness: string;
};

export default function WeeklyTrainingPlan({
  weakness,
}: Props) {

  let plan = [];

  if (weakness === "Passing") {

    plan = [
      {
        day: "Monday",
        drill: "Wall Passing",
        duration: "20 min",
        difficulty: "Beginner",
        equipment: "Ball + Wall",
      },

      {
        day: "Tuesday",
        drill: "One Touch Passing",
        duration: "25 min",
        difficulty: "Intermediate",
        equipment: "Ball",
      },

      {
        day: "Wednesday",
        drill: "Recovery",
        duration: "15 min",
        difficulty: "Easy",
        equipment: "None",
      },

      {
        day: "Thursday",
        drill: "Long Passing",
        duration: "30 min",
        difficulty: "Intermediate",
        equipment: "Ball",
      },

      {
        day: "Friday",
        drill: "Passing Accuracy",
        duration: "20 min",
        difficulty: "Intermediate",
        equipment: "Targets",
      },

      {
        day: "Saturday",
        drill: "Match Simulation",
        duration: "45 min",
        difficulty: "Advanced",
        equipment: "Ball",
      },

      {
        day: "Sunday",
        drill: "Rest",
        duration: "-",
        difficulty: "-",
        equipment: "-",
      },
    ];
  }

  else if (weakness === "Vision") {

    plan = [
      {
        day: "Monday",
        drill: "Scanning Drill",
        duration: "20 min",
        difficulty: "Intermediate",
        equipment: "Ball",
      },

      {
        day: "Tuesday",
        drill: "Decision Making",
        duration: "25 min",
        difficulty: "Intermediate",
        equipment: "Cones",
      },

      {
        day: "Wednesday",
        drill: "Recovery",
        duration: "15 min",
        difficulty: "Easy",
        equipment: "None",
      },

      {
        day: "Thursday",
        drill: "Spatial Awareness",
        duration: "25 min",
        difficulty: "Advanced",
        equipment: "Cones",
      },

      {
        day: "Friday",
        drill: "Small Sided Games",
        duration: "30 min",
        difficulty: "Advanced",
        equipment: "Ball",
      },

      {
        day: "Saturday",
        drill: "Match Analysis",
        duration: "20 min",
        difficulty: "Easy",
        equipment: "Video",
      },

      {
        day: "Sunday",
        drill: "Rest",
        duration: "-",
        difficulty: "-",
        equipment: "-",
      },
    ];
  }

  else {

    plan = [
      {
        day: "Monday",
        drill: "Technical Training",
        duration: "30 min",
        difficulty: "Intermediate",
        equipment: "Ball",
      },
    ];
  }

  return (
    <div className="bg-gray-900 p-6 rounded-lg mb-10">

      <h2 className="text-3xl font-bold mb-6">
        Adaptive Weekly Plan
      </h2>

      <div className="space-y-4">

        {plan.map((item) => (

          <div
            key={item.day}
            className="bg-black p-4 rounded"
          >

            <h3 className="font-bold text-xl">
              {item.day}
            </h3>

            <p>
              Drill:
              {" "}
              {item.drill}
            </p>

            <p>
              Duration:
              {" "}
              {item.duration}
            </p>

            <p>
              Difficulty:
              {" "}
              {item.difficulty}
            </p>

            <p>
              Equipment:
              {" "}
              {item.equipment}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}