"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Signup = (): React.JSX.Element => {
  const router = useRouter();
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white shadow-xl rounded-xl p-8 w-96">
        <h2 className="text-3xl font-bold text-purple-600 mb-6 text-center">
          Create Account
        </h2>

        <input
          value={name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setName(e.target.value)
          }
          placeholder="Full Name"
          className="w-full mb-4 p-3 border rounded"
        />

        <input
          type="email"
          value={email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setEmail(e.target.value)
          }
          placeholder="Email"
          className="w-full mb-4 p-3 border rounded"
        />

        <input
          type="password"
          value={password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPassword(e.target.value)
          }
          placeholder="Password"
          className="w-full mb-4 p-3 border rounded"
        />

        <button
          onClick={() => router.push("/dashboard")}
          className="w-full bg-purple-600 text-white p-3 rounded hover:bg-purple-700"
        >
          Signup
        </button>
      </div>
    </div>
  );
};

export default Signup;
