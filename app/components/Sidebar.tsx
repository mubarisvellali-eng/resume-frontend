"use client";
import React from "react";
import Link from "next/link";

const Sidebar = (): React.JSX.Element => {
  return (
    <div className="w-64 bg-emerald-600 text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-8">Resume Portal</h2>
      <nav className="flex flex-col gap-4">
        <Link href="/dashboard" className="hover:bg-emerald-500 p-2 rounded">
          Dashboard
        </Link>
        <Link href="/resume" className="hover:bg-emerald-500 p-2 rounded">
          Resume
        </Link>
        <Link href="/skills" className="hover:bg-emerald-500 p-2 rounded">
          Skills
        </Link>
        <Link href="/education" className="hover:bg-emerald-500 p-2 rounded">
          Education
        </Link>
        <Link href="/experience" className="hover:bg-emerald-500 p-2 rounded">
          Experience
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
