"use client";
import React from "react";
import Link from "next/link";

export default function HRDashboard() {
    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-emerald-900 text-white flex flex-col hidden md:flex">
                <div className="p-6 border-b border-emerald-800">
                    <h2 className="text-2xl font-bold tracking-tight">TalentBridge</h2>
                    <p className="text-emerald-300 text-sm mt-1">HR Portal</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/dashboard/hr" className="block px-4 py-3 rounded-lg bg-emerald-800 text-white font-medium">
                        Dashboard
                    </Link>
                    <Link href="/dashboard/hr/profile" className="block px-4 py-3 rounded-lg text-emerald-200 hover:bg-emerald-800 hover:text-white transition-colors">
                        Company Profile
                    </Link>
                    <a href="#" className="block px-4 py-3 rounded-lg text-emerald-200 hover:bg-emerald-800 hover:text-white transition-colors">
                        Job Postings
                    </a>
                    <a href="#" className="block px-4 py-3 rounded-lg text-emerald-200 hover:bg-emerald-800 hover:text-white transition-colors">
                        Candidates
                    </a>
                </nav>
                <div className="p-4 border-t border-emerald-800">
                    <Link href="/login" className="block w-full text-center px-4 py-2 bg-emerald-800 hover:bg-emerald-700 rounded-lg text-sm transition-colors">
                        Sign Out
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Welcome back, Sarah</h1>
                        <p className="text-gray-500 mt-1">Here is what is happening with your hiring today.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg shadow transition-colors">
                            + Post New Job
                        </button>
                    </div>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Active Jobs</p>
                            <h3 className="text-3xl font-bold text-gray-900 mt-1">12</h3>
                        </div>
                        <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 text-xl font-bold">briefcase</div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Applicants</p>
                            <h3 className="text-3xl font-bold text-gray-900 mt-1">248</h3>
                        </div>
                        <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 text-xl font-bold">users</div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Interviews Scheduled</p>
                            <h3 className="text-3xl font-bold text-gray-900 mt-1">10</h3>
                        </div>
                        <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 text-xl font-bold">calendar</div>
                    </div>
                </div>

                {/* Recent Applications Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <h2 className="text-lg font-bold text-gray-900">Recent Applications</h2>
                        <a href="#" className="text-sm text-emerald-600 font-medium hover:underline">View All</a>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-sm">
                                    <th className="p-4 font-medium">Candidate Name</th>
                                    <th className="p-4 font-medium">Applied Role</th>
                                    <th className="p-4 font-medium">Date Applied</th>
                                    <th className="p-4 font-medium">Status</th>
                                    <th className="p-4 font-medium">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 font-medium text-gray-900">Alex Johnson</td>
                                    <td className="p-4 text-gray-600">Frontend Developer</td>
                                    <td className="p-4 text-gray-500 text-sm">Oct 24, 2026</td>
                                    <td className="p-4">
                                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">Under Review</span>
                                    </td>
                                    <td className="p-4">
                                        <button className="text-emerald-600 hover:text-emerald-900 text-sm font-medium">Review Resume</button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 font-medium text-gray-900">Maria Garcia</td>
                                    <td className="p-4 text-gray-600">UX Designer</td>
                                    <td className="p-4 text-gray-500 text-sm">Oct 23, 2026</td>
                                    <td className="p-4">
                                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Interviewing</span>
                                    </td>
                                    <td className="p-4">
                                        <button className="text-emerald-600 hover:text-emerald-900 text-sm font-medium">Review Resume</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
