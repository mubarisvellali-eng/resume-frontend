"use client";
import React from "react";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";

const Resume = (): React.JSX.Element => {
  const [file, setFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold text-emerald-700 mb-6">
          Upload Resume
        </h1>

        <div className="bg-white p-8 rounded-xl shadow">
          <input type="file" onChange={handleChange} className="mb-4" />

          {file && <p className="mb-4 text-green-600">{file.name}</p>}

          <button className="bg-emerald-600 text-white px-6 py-2 rounded">
            Upload
          </button>
        </div>
      </div>
    </div>
  );
};

export default Resume;
