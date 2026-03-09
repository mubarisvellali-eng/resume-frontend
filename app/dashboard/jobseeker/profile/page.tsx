"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function JobSeekerProfile() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "+1 (555) 123-4567",
        headline: "Frontend React Developer",
        experience: "5 years building scalable web applications.",
        portfolioUrl: "https://johndoe.dev"
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Profile saved successfully.");
        router.push("/dashboard/jobseeker");
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-indigo-900 text-white flex flex-col hidden md:flex">
                <div className="p-6 border-b border-indigo-800">
                    <h2 className="text-2xl font-bold tracking-tight">TalentBridge</h2>
                    <p className="text-indigo-300 text-sm mt-1">Candidate Portal</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/dashboard/jobseeker" className="block px-4 py-3 rounded-lg text-indigo-200 hover:bg-indigo-800 hover:text-white transition-colors">
                        Overview
                    </Link>
                    <Link href="/dashboard/jobseeker/profile" className="block px-4 py-3 rounded-lg bg-indigo-800 text-white font-medium">
                        My Profile
                    </Link>
                    <Link href="/dashboard/jobseeker/jobs" className="block px-4 py-3 rounded-lg text-indigo-200 hover:bg-indigo-800 hover:text-white transition-colors">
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
            <main className="flex-1 p-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
                    <p className="text-gray-500 mt-1">Manage your professional identity to stand out to employers.</p>
                </header>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 max-w-4xl overflow-hidden mb-8">
                    <div className="p-8">
                        <form onSubmit={handleSave} className="space-y-8">
                            {/* Basic Info */}
                            <section>
                                <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Personal Details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                        <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                        <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                        <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-gray-50 text-gray-500 cursor-not-allowed" disabled />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                                    </div>
                                </div>
                            </section>

                            {/* Professional Persona */}
                            <section>
                                <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Professional Summary</h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Professional Headline (e.g. Senior Frontend Developer)</label>
                                        <input type="text" name="headline" value={formData.headline} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Bio / Experience Summary</label>
                                        <textarea name="experience" value={formData.experience} onChange={handleChange} rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-y"></textarea>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Portfolio or Personal Website URL</label>
                                        <input type="url" name="portfolioUrl" value={formData.portfolioUrl} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                                    </div>
                                </div>
                            </section>

                            {/* Resume Upload - Visual Only */}
                            <section>
                                <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Resume</h3>
                                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                                    <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 mx-auto mb-4">
                                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                        </svg>
                                    </div>
                                    <p className="text-sm font-medium text-gray-900 mb-1">Click to upload or drag and drop</p>
                                    <p className="text-xs text-gray-500">PDF, DOCX up to 10MB</p>
                                </div>
                            </section>

                            <div className="pt-6 border-t border-gray-100 flex justify-end gap-4">
                                <Link href="/dashboard/jobseeker" className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">
                                    Cancel
                                </Link>
                                <button type="submit" className="px-6 py-3 bg-indigo-600 rounded-lg text-white font-medium hover:bg-indigo-700 transition-colors shadow">
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
}
