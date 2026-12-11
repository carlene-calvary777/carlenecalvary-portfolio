import Link from "next/link";

export default function Navbar() {
  return (
    <div
      className="
        flex
        items-center
        justify-center
        text-xs
        md:text-sm
        gap-8
        bg-[#E6EAEB]
        p-15
        mx-auto
      "
    >
      <Link
        href="/"
        className="text-[#233551] hover:underline"
      >
        Home
      </Link>

      <Link
        href="/about"
        className="text-[#233551] hover:underline"
      >
        About Me
      </Link>

      <Link
        href="/contact"
        className="text-[#233551] hover:underline"
      >
        Contact
      </Link>
    </div>
  );
}