"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HRProfile() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        companyName: "Acme Corp",
        industry: "Technology",
        employeeCount: "50-200",
        website: "https://acme.example.com",
        description: "Leading the future of cloud computing.",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Company profile saved successfully.");
        router.push("/dashboard/hr");
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-indigo-900 text-white flex flex-col hidden md:flex">
                <div className="p-6 border-b border-indigo-800">
                    <h2 className="text-2xl font-bold tracking-tight">TalentBridge</h2>
                    <p className="text-indigo-300 text-sm mt-1">HR Portal</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/dashboard/hr" className="block px-4 py-3 rounded-lg text-indigo-200 hover:bg-indigo-800 hover:text-white transition-colors">
                        Dashboard
                    </Link>
                    <Link href="/dashboard/hr/profile" className="block px-4 py-3 rounded-lg bg-indigo-800 text-white font-medium">
                        Company Profile
                    </Link>
                    <a href="#" className="block px-4 py-3 rounded-lg text-indigo-200 hover:bg-indigo-800 hover:text-white transition-colors">
                        Job Postings
                    </a>
                    <a href="#" className="block px-4 py-3 rounded-lg text-indigo-200 hover:bg-indigo-800 hover:text-white transition-colors">
                        Candidates
                    </a>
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
                    <h1 className="text-3xl font-bold text-gray-900">Company Profile</h1>
                    <p className="text-gray-500 mt-1">Update your company details and employer brand.</p>
                </header>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 max-w-3xl overflow-hidden">
                    <div className="p-6 md:p-10">
                        <form onSubmit={handleSave} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                                    <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                                    <select name="industry" value={formData.industry} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-white">
                                        <option>Technology</option>
                                        <option>Finance</option>
                                        <option>Healthcare</option>
                                        <option>Retail</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Company Size</label>
                                    <select name="employeeCount" value={formData.employeeCount} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-white">
                                        <option>1-10</option>
                                        <option>11-50</option>
                                        <option>50-200</option>
                                        <option>201-500</option>
                                        <option>500+</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Website URL</label>
                                    <input type="url" name="website" value={formData.website} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Corporate Description</label>
                                <textarea name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-y"></textarea>
                            </div>

                            <div className="pt-4 border-t border-gray-100 flex justify-end gap-4">
                                <Link href="/dashboard/hr" className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">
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
