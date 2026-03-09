"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
    const router = useRouter();
    const [role, setRole] = useState("jobseeker");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        try {
            const res = await fetch("http://localhost:8000/api/accounts/register/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    first_name: firstName,
                    last_name: lastName,
                    username: email, // Django requires username, map email to it
                    email,
                    password,
                    role,
                }),
            });

            if (res.ok) {
                const data = await res.json();
                // We could save the token in localStorage or cookies
                // localStorage.setItem("token", data.token);
                // Redirect user to login after successful register
                alert(`Registered successfully as a ${role === 'hr' ? 'HR Professional' : 'Job Seeker'}! Redirecting to login...`);
                router.push("/login");
            } else {
                const errData = await res.json();
                setError(errData.email ? errData.email[0] : "Registration failed. Please check your data.");
            }
        } catch (err) {
            setError("Network error. Please try again later.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="bg-white/80 backdrop-blur-xl p-10 rounded-2xl shadow-xl w-full max-w-lg border border-white/40">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Create an Account</h2>
                <p className="text-center text-gray-500 mb-8">Join TalentBridge today.</p>

                {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm text-center">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                            <input required type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" placeholder="John" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                            <input required type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" placeholder="Doe" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" placeholder="john@example.com" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" placeholder="••••••••" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">I am a...</label>
                        <div className="flex gap-4">
                            <label className={`flex-1 flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${role === 'jobseeker' ? 'border-emerald-600 bg-emerald-50/50' : 'border-gray-200 hover:border-emerald-300'}`}>
                                <input type="radio" value="jobseeker" checked={role === 'jobseeker'} onChange={() => setRole('jobseeker')} className="sr-only" />
                                <span className={`font-medium ${role === 'jobseeker' ? 'text-emerald-700' : 'text-gray-600'}`}>Job Seeker</span>
                            </label>
                            <label className={`flex-1 flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${role === 'hr' ? 'border-emerald-600 bg-emerald-50/50' : 'border-gray-200 hover:border-emerald-300'}`}>
                                <input type="radio" value="hr" checked={role === 'hr'} onChange={() => setRole('hr')} className="sr-only" />
                                <span className={`font-medium ${role === 'hr' ? 'text-emerald-700' : 'text-gray-600'}`}>HR Professional</span>
                            </label>
                        </div>
                    </div>

                    <button type="submit" className="w-full py-4 bg-linear-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all outline-none focus:ring-4 focus:ring-emerald-200">
                        Create Account
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link href="/login" className="text-emerald-600 font-semibold hover:underline">
                        Log in instead
                    </Link>
                </p>
            </div>
        </div>
    );
}
