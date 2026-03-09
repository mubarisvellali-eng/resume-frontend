"use client";
import React from "react";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Experience } from "@/types";
import { v4 as uuidv4 } from "uuid";

const ExperiencePage = (): React.JSX.Element => {
  const [experienceList, setExperienceList] = useState<Experience[]>([]);
  const [formData, setFormData] = useState<Experience>({
    id: "",
    company: "",
    role: "",
    location: "",
    startDate: "",
    endDate: "",
    description: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("experience");
    if (saved) setExperienceList(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("experience", JSON.stringify(experienceList));
  }, [experienceList]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addExperience = () => {
    if (!formData.company || !formData.role) return;

    setExperienceList([
      ...experienceList,
      { ...formData, id: uuidv4() },
    ]);

    setFormData({
      id: "",
      company: "",
      role: "",
      location: "",
      startDate: "",
      endDate: "",
      description: "",
    });
  };

  const deleteExperience = (id: string) => {
    setExperienceList(experienceList.filter((exp) => exp.id !== id));
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold text-emerald-700 mb-6">
          Experience
        </h1>

        {/* Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg mb-10">
          <div className="grid md:grid-cols-2 gap-4">
            <input name="company" value={formData.company}
              onChange={handleChange} placeholder="Company"
              className="input-style" />

            <input name="role" value={formData.role}
              onChange={handleChange} placeholder="Role"
              className="input-style" />

            <input name="location" value={formData.location}
              onChange={handleChange} placeholder="Location"
              className="input-style" />

            <input name="startDate" value={formData.startDate}
              onChange={handleChange} placeholder="Start Date"
              className="input-style" />

            <input name="endDate" value={formData.endDate}
              onChange={handleChange} placeholder="End Date"
              className="input-style" />
          </div>

          <textarea name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Job Description"
            className="input-style mt-4"
          />

          <button
            onClick={addExperience}
            className="mt-6 bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition"
          >
            Add Experience
          </button>
        </div>

        {/* Timeline Cards */}
        <div className="space-y-6">
          {experienceList.map((exp) => (
            <div
              key={exp.id}
              className="bg-white p-6 rounded-xl shadow-md border-l-4 border-emerald-600"
            >
              <div className="flex justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-emerald-700">
                    {exp.role}
                  </h3>
                  <p className="text-gray-600">
                    {exp.company} — {exp.location}
                  </p>
                  <p className="text-sm text-gray-500">
                    {exp.startDate} - {exp.endDate}
                  </p>
                  <p className="mt-2">{exp.description}</p>
                </div>

                <button
                  onClick={() => deleteExperience(exp.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;
