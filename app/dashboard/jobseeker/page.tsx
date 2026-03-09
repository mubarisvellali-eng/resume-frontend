"use client";
import React from "react";
import Link from "next/link";

export default function JobSeekerDashboard() {
    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-emerald-900 text-white flex flex-col hidden md:flex">
                <div className="p-6 border-b border-emerald-800">
                    <h2 className="text-2xl font-bold tracking-tight">TalentBridge</h2>
                    <p className="text-emerald-300 text-sm mt-1">Candidate Portal</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/dashboard/jobseeker" className="block px-4 py-3 rounded-lg bg-emerald-800 text-white font-medium">
                        Overview
                    </Link>
                    <Link href="/dashboard/jobseeker/profile" className="block px-4 py-3 rounded-lg text-emerald-200 hover:bg-emerald-800 hover:text-white transition-colors">
                        My Profile
                    </Link>
                    <Link href="/dashboard/jobseeker/jobs" className="block px-4 py-3 rounded-lg text-emerald-200 hover:bg-emerald-800 hover:text-white transition-colors">
                        Find Jobs
                    </Link>
                    <Link href="/dashboard/jobseeker/applications" className="block px-4 py-3 rounded-lg text-emerald-200 hover:bg-emerald-800 hover:text-white transition-colors">
                        Applications
                    </Link>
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
                        <h1 className="text-3xl font-bold text-gray-900">Welcome, Job Seeker!</h1>
                        <p className="text-gray-500 mt-1">Find your next opportunity and track your applications.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="/dashboard/jobseeker/profile" className="w-10 h-10 rounded-full bg-emerald-100 border-2 border-emerald-200 overflow-hidden text-center leading-9 text-emerald-600 font-bold">
                            JS
                        </Link>
                    </div>
                </header>

                {/* Action Banner */}
                <div className="bg-linear-to-r from-emerald-600 to-teal-700 rounded-2xl p-8 mb-8 text-white shadow-lg flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold mb-2">Complete Your Profile</h2>
                        <p className="text-emerald-100 max-w-lg mb-4">You are 60% done. Stand out to recruiters by adding your employment history and skills.</p>
                        <Link href="/dashboard/jobseeker/profile" className="inline-block px-6 py-2.5 bg-white text-emerald-700 font-bold rounded-lg shadow hover:bg-emerald-50 transition-colors">
                            Update Profile
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main List */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-bold text-gray-900">Recommended Jobs</h3>
                            <Link href="/dashboard/jobseeker/jobs" className="text-emerald-600 font-medium text-sm hover:underline">See matches</Link>
                        </div>

                        <div className="space-y-4">
                            {/* Job Card */}
                            <div className="bg-white p-6 rounded-2xl flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex gap-4 items-center">
                                    <div className="w-14 h-14 bg-red-50 rounded-lg flex items-center justify-center text-red-600 font-bold text-xl">
                                        A
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">Senior Frontend Engineer</h4>
                                        <p className="text-gray-500 text-sm">Acme Corp • San Francisco (Remote) • $120k - $160k</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="px-4 py-2 border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg font-medium text-sm transition-colors">Save</button>
                                    <button className="px-4 py-2 bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg font-medium text-sm transition-colors shadow">Apply</button>
                                </div>
                            </div>

                            {/* Job Card */}
                            <div className="bg-white p-6 rounded-2xl flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex gap-4 items-center">
                                    <div className="w-14 h-14 bg-teal-50 rounded-lg flex items-center justify-center text-teal-600 font-bold text-xl">
                                        G
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">React Developer</h4>
                                        <p className="text-gray-500 text-sm">Global Tech • New York (Hybrid) • $100k - $130k</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="px-4 py-2 border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg font-medium text-sm transition-colors">Save</button>
                                    <button className="px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg font-medium text-sm transition-colors shadow">Apply</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-900">Application Status</h3>
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-sm font-medium text-gray-500">TechLead at StartUp Inc</span>
                                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full">In Progress</span>
                            </div>
                            <p className="text-sm text-gray-600">Applied 3 days ago. Recruiter reviewing your profile.</p>
                            <div className="mt-4 w-full bg-gray-100 rounded-full h-2">
                                <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '40%' }}></div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-sm font-medium text-gray-500">UI Dev at DesignCo</span>
                                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full">Interview</span>
                            </div>
                            <p className="text-sm text-gray-600">Initial screening scheduled for tomorrow at 2 PM.</p>
                            <div className="mt-4 w-full bg-gray-100 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
