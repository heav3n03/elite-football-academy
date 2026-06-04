export default function ShootingPage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-6xl font-bold mb-4">
        Shooting Academy
      </h1>

      <p className="text-gray-400 text-xl mb-10">
        Learn how elite finishers score consistently.
      </p>

      {/* Overview */}

      <section className="mb-12">

        <h2 className="text-3xl font-bold mb-6">
          What Makes An Elite Finisher?
        </h2>

        <div className="grid grid-cols-5 gap-4">

          <div className="bg-gray-900 p-4 rounded">
            Accuracy
          </div>

          <div className="bg-gray-900 p-4 rounded">
            Power
          </div>

          <div className="bg-gray-900 p-4 rounded">
            Composure
          </div>

          <div className="bg-gray-900 p-4 rounded">
            Timing
          </div>

          <div className="bg-gray-900 p-4 rounded">
            Decision Making
          </div>

        </div>

      </section>

      {/* Fundamentals */}

      <section className="mb-12">

        <h2 className="text-3xl font-bold mb-6">
          Shooting Fundamentals
        </h2>

        <div className="bg-gray-900 p-6 rounded-lg">

          <ul className="space-y-3">

            <li>Plant foot beside the ball.</li>

            <li>Keep your head steady.</li>

            <li>Strike through the center of the ball.</li>

            <li>Watch the target before shooting.</li>

            <li>Stay relaxed under pressure.</li>

          </ul>

        </div>

      </section>

      {/* Mistakes */}

      <section className="mb-12">

        <h2 className="text-3xl font-bold mb-6">
          Common Mistakes
        </h2>

        <div className="grid grid-cols-2 gap-6">

          <div className="bg-gray-900 p-6 rounded">
            Leaning Back While Shooting
          </div>

          <div className="bg-gray-900 p-6 rounded">
            Ignoring Weak Foot
          </div>

          <div className="bg-gray-900 p-6 rounded">
            Looking Down Too Long
          </div>

          <div className="bg-gray-900 p-6 rounded">
            Rushing The Finish
          </div>

        </div>

      </section>

      {/* Drill Library */}

      <section className="mb-12">

        <h2 className="text-3xl font-bold mb-6">
          Drill Library
        </h2>

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-gray-900 p-6 rounded-lg">

            <h3 className="text-2xl font-bold mb-4">
              Beginner
            </h3>

            <ul className="space-y-2">

              <li>50 Stationary Finishes</li>

              <li>Target Corners</li>

              <li>Weak Foot Practice</li>

              <li>Wall Rebounds</li>

            </ul>

          </div>

          <div className="bg-gray-900 p-6 rounded-lg">

            <h3 className="text-2xl font-bold mb-4">
              Intermediate
            </h3>

            <ul className="space-y-2">

              <li>First Time Finishing</li>

              <li>Volley Practice</li>

              <li>Movement Before Shot</li>

              <li>Finishing On The Turn</li>

            </ul>

          </div>

          <div className="bg-gray-900 p-6 rounded-lg">

            <h3 className="text-2xl font-bold mb-4">
              Advanced
            </h3>

            <ul className="space-y-2">

              <li>Pressure Finishing</li>

              <li>1v1 Finishing</li>

              <li>Reaction Finishing</li>

              <li>Match Simulation</li>

            </ul>

          </div>

        </div>

      </section>

      {/* Weekly Program */}

      <section className="mb-12">

        <h2 className="text-3xl font-bold mb-6">
          Weekly Shooting training roadmap
        </h2>

        <div className="grid grid-cols-7 gap-3">

          <div className="bg-gray-900 p-4 rounded">
            Monday<br />Accuracy
          </div>

          <div className="bg-gray-900 p-4 rounded">
            Tuesday<br />Weak Foot
          </div>

          <div className="bg-gray-900 p-4 rounded">
            Wednesday<br />Recovery
          </div>

          <div className="bg-gray-900 p-4 rounded">
            Thursday<br />Power
          </div>

          <div className="bg-gray-900 p-4 rounded">
            Friday<br />Movement
          </div>

          <div className="bg-gray-900 p-4 rounded">
            Saturday<br />Match Simulation
          </div>

          <div className="bg-gray-900 p-4 rounded">
            Sunday<br />Rest
          </div>

        </div>

      </section>

      {/* Benchmarks */}

      <section className="mb-12">

        <h2 className="text-3xl font-bold mb-6">
          Performance Benchmarks
        </h2>

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-gray-900 p-6 rounded">
            Beginner<br /><br />
            30 / 100 Targets
          </div>

          <div className="bg-gray-900 p-6 rounded">
            Intermediate<br /><br />
            60 / 100 Targets
          </div>

          <div className="bg-gray-900 p-6 rounded">
            Advanced<br /><br />
            85 / 100 Targets
          </div>

        </div>

      </section>

      {/* Challenges */}

      <section className="mb-12">

        <h2 className="text-3xl font-bold mb-6">
          practice tasks
        </h2>

        <div className="grid grid-cols-4 gap-6">

          <div className="bg-gray-900 p-6 rounded">
            100 Weak Foot Goals
          </div>

          <div className="bg-gray-900 p-6 rounded">
             top corner only while  shooting
          </div>

          <div className="bg-gray-900 p-6 rounded">
            One Touch Finishing
          </div>

          <div className="bg-gray-900 p-6 rounded">
           take 1000 Touchs 
          </div>

        </div>

      </section>

    </main>
  );
}