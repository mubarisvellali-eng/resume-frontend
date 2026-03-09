"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function FindJobsPage() {
    const [searchQuery, setSearchQuery] = useState("");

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
                    <Link href="/dashboard/jobseeker/jobs" className="block px-4 py-3 rounded-lg bg-indigo-800 text-white font-medium">
                        Find Jobs
                    </Link>
                    <Link href="/dashboard/jobseeker/applications" className="block px-4 py-3 rounded-lg text-indigo-200 hover:bg-indigo-800 hover:text-white transition-colors">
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
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Find Jobs</h1>
                    <p className="text-gray-500 mt-1">Discover your next career opportunity.</p>
                </header>

                {/* Search and Filter Section */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <span className="text-gray-400">🔍</span>
                        </div>
                        <input
                            type="text"
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                            placeholder="Job title, keywords, or company..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="w-full md:w-48">
                        <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-gray-700 bg-white">
                            <option value="">Location</option>
                            <option value="remote">Remote</option>
                            <option value="ny">New York, NY</option>
                            <option value="sf">San Francisco, CA</option>
                        </select>
                    </div>
                    <button className="px-8 py-3 bg-indigo-600 rounded-xl text-white font-bold hover:bg-indigo-700 transition-colors shadow">
                        Search
                    </button>
                </div>

                {/* Results List */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold text-gray-700">Showing Recommended Roles</h2>
                        <span className="text-sm text-gray-500">24 jobs found</span>
                    </div>

                    {[
                        { title: "Senior Frontend Engineer", company: "Acme Corp", location: "San Francisco (Remote)", salary: "$120k - $160k", icon: "A", color: "text-red-600 bg-red-50", type: "Full-time" },
                        { title: "React Developer", company: "Global Tech", location: "New York (Hybrid)", salary: "$100k - $130k", icon: "G", color: "text-purple-600 bg-purple-50", type: "Full-time" },
                        { title: "UX/UI Designer", company: "DesignCo", location: "Remote", salary: "$90k - $120k", icon: "D", color: "text-blue-600 bg-blue-50", type: "Contract" },
                        { title: "Product Manager", company: "StartUp Inc", location: "Austin, TX", salary: "$130k - $150k", icon: "S", color: "text-green-600 bg-green-50", type: "Full-time" },
                        { title: "Backend Developer (Node.js)", company: "CloudNet", location: "Seattle, WA", salary: "$110k - $140k", icon: "C", color: "text-indigo-600 bg-indigo-50", type: "Full-time" }
                    ].map((job, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex gap-4 items-center">
                                <div className={`w-14 h-14 rounded-lg flex items-center justify-center font-bold text-xl ${job.color}`}>
                                    {job.icon}
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-900 hover:text-indigo-600 cursor-pointer transition-colors">{job.title}</h4>
                                    <div className="flex flex-wrap items-center gap-2 mt-1">
                                        <p className="text-gray-500 text-sm font-medium">{job.company}</p>
                                        <span className="text-gray-300">•</span>
                                        <p className="text-gray-500 text-sm">{job.location}</p>
                                        <span className="text-gray-300">•</span>
                                        <p className="text-gray-500 text-sm">{job.salary}</p>
                                    </div>
                                    <div className="mt-2">
                                        <span className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-md">{job.type}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-3 w-full sm:w-auto mt-4 sm:mt-0">
                                <button className="flex-1 sm:flex-none px-4 py-2 border border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-600 rounded-lg font-medium text-sm transition-all text-center">Save</button>
                                <button className="flex-1 sm:flex-none px-6 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg font-medium text-sm transition-colors shadow text-center">Apply</button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
