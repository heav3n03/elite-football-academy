export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Player Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-6">

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2 className="text-xl">Overall</h2>
          <p className="text-5xl font-bold mt-3">
            74
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2 className="text-xl">Technical</h2>
          <p className="text-5xl font-bold mt-3">
            78
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2 className="text-xl">Physical</h2>
          <p className="text-5xl font-bold mt-3">
            71
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2 className="text-xl">Mental</h2>
          <p className="text-5xl font-bold mt-3">
            73
          </p>
        </div>

      </div>
<h2 className="text-3xl font-bold mt-12 mb-6">
  Skill Breakdown
</h2>

<div className="space-y-6">

  <div>
    <p>Shooting</p>

    <div className="w-full bg-gray-800 h-5 rounded">
      <div className="bg-white h-5 rounded w-[80%]"></div>
    </div>

  </div>

  <div>
    <p>Passing</p>

    <div className="w-full bg-gray-800 h-5 rounded">
      <div className="bg-white h-5 rounded w-[70%]"></div>
    </div>

  </div>

  <div>
    <p>Dribbling</p>

    <div className="w-full bg-gray-800 h-5 rounded">
      <div className="bg-white h-5 rounded w-[85%]"></div>
    </div>

  </div>

  <div>
    <p>Vision</p>

    <div className="w-full bg-gray-800 h-5 rounded">
      <div className="bg-white h-5 rounded w-[65%]"></div>
    </div>

  </div>

  <div>
    <p>Fitness</p>

    <div className="w-full bg-gray-800 h-5 rounded">
      <div className="bg-white h-5 rounded w-[75%]"></div>
    </div>

  </div>

</div>
<h2 className="text-3xl font-bold mt-12 mb-6">
  Recommended Focus Areas
</h2>

<div className="grid grid-cols-3 gap-6">

  <div className="bg-gray-900 p-6 rounded">
    Weak Foot Training
  </div>

  <div className="bg-gray-900 p-6 rounded">
    Finishing Drills
  </div>

  <div className="bg-gray-900 p-6 rounded">
    Sprint Development
  </div>

</div>
    </main>
  );
}