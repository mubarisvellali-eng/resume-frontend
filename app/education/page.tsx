"use client";
import React from "react";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Education } from "@/types";
import { v4 as uuidv4 } from "uuid";

const EducationPage = (): React.JSX.Element => {
  const [educationList, setEducationList] = useState<Education[]>([]);
  const [formData, setFormData] = useState<Education>({
    id: "",
    degree: "",
    institution: "",
    field: "",
    startYear: "",
    endYear: "",
    grade: "",
    description: "",
  });

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("education");
    if (saved) setEducationList(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("education", JSON.stringify(educationList));
  }, [educationList]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addEducation = () => {
    if (!formData.degree || !formData.institution) return;

    setEducationList([
      ...educationList,
      { ...formData, id: uuidv4() },
    ]);

    setFormData({
      id: "",
      degree: "",
      institution: "",
      field: "",
      startYear: "",
      endYear: "",
      grade: "",
      description: "",
    });
  };

  const deleteEducation = (id: string) => {
    setEducationList(educationList.filter((item) => item.id !== id));
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold text-emerald-700 mb-6">
          Education
        </h1>

        {/* Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="degree" value={formData.degree}
              onChange={handleChange} placeholder="Degree"
              className="input-style" />

            <input name="institution" value={formData.institution}
              onChange={handleChange} placeholder="Institution"
              className="input-style" />

            <input name="field" value={formData.field}
              onChange={handleChange} placeholder="Field of Study"
              className="input-style" />

            <input name="grade" value={formData.grade}
              onChange={handleChange} placeholder="Grade / GPA"
              className="input-style" />

            <input name="startYear" value={formData.startYear}
              onChange={handleChange} placeholder="Start Year"
              className="input-style" />

            <input name="endYear" value={formData.endYear}
              onChange={handleChange} placeholder="End Year"
              className="input-style" />
          </div>

          <textarea name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            className="input-style mt-4"
          />

          <button
            onClick={addEducation}
            className="mt-6 bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition"
          >
            Add Education
          </button>
        </div>

        {/* Timeline Display */}
        <div className="space-y-6">
          {educationList.map((edu) => (
            <div
              key={edu.id}
              className="bg-white p-6 rounded-xl shadow-md border-l-4 border-emerald-600"
            >
              <div className="flex justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-emerald-700">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-600">{edu.institution}</p>
                  <p className="text-sm text-gray-500">
                    {edu.startYear} - {edu.endYear}
                  </p>
                  <p className="mt-2">{edu.description}</p>
                </div>

                <button
                  onClick={() => deleteEducation(edu.id)}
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

export default EducationPage;
