import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white/70 backdrop-blur-lg p-12 rounded-3xl shadow-2xl max-w-2xl w-full border border-white/50">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-teal-600 mb-6 drop-shadow-sm">
          Welcome to TalentBridge
        </h1>
        <p className="text-xl text-gray-700 mb-10 leading-relaxed font-light">
          Your premier platform connecting top-tier professionals with leading enterprises.
          Join our network to unlock your potential or find your next star employee.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            href="/login"
            className="px-8 py-4 bg-white text-emerald-600 font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-emerald-100"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="px-8 py-4 bg-linear-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-1 transition-all duration-300"
          >
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
}
