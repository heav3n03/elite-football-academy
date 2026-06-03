import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      <section className="flex flex-col justify-center items-center h-[90vh]">

        <h1 className="text-7xl font-bold text-center">
          ELITE FOOTBALL ACADEMY
        </h1>

        <p className="text-xl mt-6 text-gray-400">
          Personalized Football Development Platform
        </p>

        <Link
          href="/survey"
          className="mt-10 bg-white text-black px-8 py-4 rounded-lg font-bold"
        >
          Start Assessment
        </Link>

      </section>

    </main>
  );
}