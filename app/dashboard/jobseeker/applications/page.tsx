"use client";
import React from "react";
import Link from "next/link";

export default function ApplicationsPage() {
    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-indigo-900 text-white flex flex-col hidden md:flex shrink-0">
                <div className="p-6 border-b border-indigo-800">
                    <h2 className="text-2xl font-bold tracking-tight">TalentBridge</h2>
                    <p className="text-indigo-300 text-sm mt-1">Candidate Portal</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/dashboard/jobseeker" className="block px-4 py-3 rounded-lg text-indigo-200 hover:bg-indigo-800 hover:text-white transition-colors">
                        Overview
                    </Link>
                    <Link href="/dashboard/jobseeker/profile" className="block px-4 py-3 rounded-lg text-indigo-200 hover:bg-indigo-800 hover:text-white transition-colors">
                        My Profile
                    </Link>
                    <Link href="/dashboard/jobseeker/jobs" className="block px-4 py-3 rounded-lg text-indigo-200 hover:bg-indigo-800 hover:text-white transition-colors">
                        Find Jobs
                    </Link>
                    <Link href="/dashboard/jobseeker/applications" className="block px-4 py-3 rounded-lg bg-indigo-800 text-white font-medium">
                        Applications
                    </Link>
                </nav>
                <div className="p-4 border-t border-indigo-800">
                    <Link href="/login" className="block w-full text-center px-4 py-2 bg-indigo-800 hover:bg-indigo-700 rounded-lg text-sm transition-colors">
                        Sign Out
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto w-full">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
                        <p className="text-gray-500 mt-1">Track and manage your submitted job applications.</p>
                    </div>
                </header>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-sm sticky top-0">
                                    <th className="p-6 font-medium">Job Title & Company</th>
                                    <th className="p-6 font-medium">Stage</th>
                                    <th className="p-6 font-medium">Applied Date</th>
                                    <th className="p-6 font-medium">Last Update</th>
                                    <th className="p-6 font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 px-6 flex items-center gap-4">
                                        <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center font-bold text-lg text-indigo-600">S</div>
                                        <div>
                                            <p className="font-bold text-gray-900">TechLead</p>
                                            <p className="text-sm text-gray-500">StartUp Inc</p>
                                        </div>
                                    </td>
                                    <td className="p-4 px-6">
                                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-bold inline-block">In Progress</span>
                                    </td>
                                    <td className="p-4 px-6 text-gray-600 text-sm">Oct 26, 2026</td>
                                    <td className="p-4 px-6 text-gray-600 text-sm">3 days ago</td>
                                    <td className="p-4 px-6 whitespace-nowrap">
                                        <button className="text-indigo-600 hover:text-indigo-900 text-sm font-medium mr-3 transition-colors">View Details</button>
                                        <button className="text-gray-400 hover:text-red-500 text-sm font-medium transition-colors">Withdraw</button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 px-6 flex items-center gap-4">
                                        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center font-bold text-lg text-blue-600">D</div>
                                        <div>
                                            <p className="font-bold text-gray-900">UI Dev</p>
                                            <p className="text-sm text-gray-500">DesignCo</p>
                                        </div>
                                    </td>
                                    <td className="p-4 px-6">
                                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-bold inline-block">Interview</span>
                                    </td>
                                    <td className="p-4 px-6 text-gray-600 text-sm">Oct 24, 2026</td>
                                    <td className="p-4 px-6 text-gray-600 text-sm">1 day ago</td>
                                    <td className="p-4 px-6 whitespace-nowrap">
                                        <button className="text-indigo-600 hover:text-indigo-900 text-sm font-medium mr-3 transition-colors">View Details</button>
                                        <button className="text-gray-400 hover:text-red-500 text-sm font-medium transition-colors">Withdraw</button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 px-6 flex items-center gap-4">
                                        <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center font-bold text-lg text-purple-600">G</div>
                                        <div>
                                            <p className="font-bold text-gray-900">React Developer</p>
                                            <p className="text-sm text-gray-500">Global Tech</p>
                                        </div>
                                    </td>
                                    <td className="p-4 px-6">
                                        <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-bold inline-block">Under Review</span>
                                    </td>
                                    <td className="p-4 px-6 text-gray-600 text-sm">Oct 20, 2026</td>
                                    <td className="p-4 px-6 text-gray-600 text-sm">Oct 20, 2026</td>
                                    <td className="p-4 px-6 whitespace-nowrap">
                                        <button className="text-indigo-600 hover:text-indigo-900 text-sm font-medium mr-3 transition-colors">View Details</button>
                                        <button className="text-gray-400 hover:text-red-500 text-sm font-medium transition-colors">Withdraw</button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 px-6 flex items-center gap-4">
                                        <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center font-bold text-lg text-red-600">A</div>
                                        <div>
                                            <p className="font-bold text-gray-900">Frontend Engineer</p>
                                            <p className="text-sm text-gray-500">Acme Corp</p>
                                        </div>
                                    </td>
                                    <td className="p-4 px-6">
                                        <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-bold inline-block">Rejected</span>
                                    </td>
                                    <td className="p-4 px-6 text-gray-600 text-sm">Oct 15, 2026</td>
                                    <td className="p-4 px-6 text-gray-600 text-sm">Oct 28, 2026</td>
                                    <td className="p-4 px-6 whitespace-nowrap">
                                        <button className="text-indigo-600 hover:text-indigo-900 text-sm font-medium mr-3 transition-colors">Feedback</button>
                                        <button className="text-gray-400 hover:text-gray-900 text-sm font-medium transition-colors">Archive</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-8 bg-indigo-50 p-6 rounded-2xl flex items-center justify-between border border-indigo-100">
                    <div>
                        <h3 className="text-indigo-900 font-bold text-lg mb-1">Looking for more opportunities?</h3>
                        <p className="text-indigo-700 text-sm max-w-lg">
                            We have new jobs posted every day. Check out our job board to find your next great match.
                        </p>
                    </div>
                    <Link href="/dashboard/jobseeker/jobs" className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-lg shadow-sm hover:bg-indigo-700 transition-colors">
                        Browse Jobs
                    </Link>
                </div>
            </main>
        </div>
    );
}
