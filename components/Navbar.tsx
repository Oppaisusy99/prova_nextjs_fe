"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
export default function Navbar() {
  const pathname = usePathname();

  return (

    <nav className="sticky top-0 z-50 w-full bg-red-500 text-white px-8 py-4 flex items-center justify-between">
      
      <Image 
        src={"/logo.png"}
        alt="My App"
        width={120}
        height={12} ></Image>

      <div className="flex gap-6">
        <Link href="/" className="hover:text-yellow-400 transition">
          Home
        </Link>

        <Link href="/about" className="hover:text-yellow-400 transition">
          About
        </Link>

        {pathname !== "/signin" && (
        <Link href="/signin" className="hover:text-yellow-400 transition">
          Sign In
        </Link>)}
      </div>

    </nav>
  );
}