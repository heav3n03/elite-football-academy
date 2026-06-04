import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white border-b border-gray-800">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          href="/"
          className="text-2xl font-bold tracking-wider"
        >
          anuj is gay as shit and likes to get pounded by vansh in roblox.
        </Link>

        <div className="flex gap-6 text-sm">

          <Link href="/survey">
            Survey
          </Link>

          <Link href="/dashboard">
            Dashboard
          </Link>

          <Link href="/shooting">
            Shooting
          </Link>

          <Link href="/dribbling">
            Dribbling
          </Link>

          <Link href="/passing">
            Passing
          </Link>

          <Link href="/vision">
            Vision
          </Link>

          <Link href="/space-creation">
            Space Creation
          </Link>

          <Link href="/fitness">
            Fitness
          </Link>

          <Link href="/recovery">
            Recovery
          </Link>
<Link
  href="/dashboard"
  className="hover:text-gray-300"
>
  Dashboard
</Link>

<Link
  href="/assessment"
  className="hover:text-gray-300"
>
  Assessment
</Link>
        </div>

      </div>

    </nav>
  );
}