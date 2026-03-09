"use client";
import React from "react";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";

const Skills = (): React.JSX.Element => {
  const [skills, setSkills] = useState<string[]>([]);
  const [input, setInput] = useState<string>("");

  const addSkill = (): void => {
    if (input.trim()) {
      setSkills((prev) => [...prev, input]);
      setInput("");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold text-emerald-700 mb-6">Skills</h1>

        <div className="bg-white p-6 rounded-xl shadow">
          <input
            value={input}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setInput(e.target.value)
            }
            className="border p-2 mr-2 rounded"
            placeholder="Add skill"
          />

          <button
            onClick={addSkill}
            className="bg-emerald-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>

          <ul className="mt-4 list-disc pl-5">
            {skills.map((skill: string, index: number) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Skills;
