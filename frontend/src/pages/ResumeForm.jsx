import React, { useState, useEffect } from "react";
import { post, put } from "../api";

export default function ResumeForm({ token, resume, onDone, onCancel }) {
  const [title, setTitle] = useState(resume?.title || "");
  const [personal, setPersonal] = useState(resume?.personal || { name: "", email: "", phone: "" });
  const [education, setEducation] = useState(resume?.education || []);
  const [experience, setExperience] = useState(resume?.experience || []);
  const [skills, setSkills] = useState((resume?.skills || []).join(", "));

  useEffect(() => {
    if (resume) {
      setTitle(resume.title || "");
      setPersonal(resume.personal || { name: "", email: "", phone: "" });
      setEducation(resume.education || []);
      setExperience(resume.experience || []);
      setSkills((resume.skills || []).join(", "));
    }
  }, [resume]);

  function addEdu() {
    setEducation([...education, { degree: "", institution: "", year: "" }]);
  }
  function addExp() {
    setExperience([...experience, { role: "", company: "", from: "", to: "" }]);
  }

  function updateEdu(i, field, val) {
    const arr = [...education];
    arr[i][field] = val;
    setEducation(arr);
  }
  function updateExp(i, field, val) {
    const arr = [...experience];
    arr[i][field] = val;
    setExperience(arr);
  }

  async function save() {
    const payload = { title, personal, education, experience, skills: skills.split(",").map(s => s.trim()).filter(Boolean) };
    try {
      if (resume?.id) {
        await put(`/resume/${resume.id}`, payload, token);
      } else {
        await post("/resume", payload, token);
      }
      onDone();
    } catch (err) {
      alert("Error saving");
    }
  }

  return (
    <div className="max-w-3xl bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{resume ? "Edit Resume" : "New Resume"}</h3>
        <div>
          <button onClick={onCancel} className="mr-2 px-3 py-1 border rounded">Cancel</button>
          <button onClick={save} className="px-3 py-1 bg-blue-600 text-white rounded">Save Resume</button>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm">Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-2 border rounded" />
      </div>

      <div className="mb-4">
        <h4 className="font-semibold">Personal Info</h4>
        <input value={personal.name} onChange={(e) => setPersonal({...personal, name: e.target.value})} placeholder="Name" className="w-full p-2 border rounded my-1" />
        <input value={personal.email} onChange={(e) => setPersonal({...personal, email: e.target.value})} placeholder="Email" className="w-full p-2 border rounded my-1" />
        <input value={personal.phone} onChange={(e) => setPersonal({...personal, phone: e.target.value})} placeholder="Phone" className="w-full p-2 border rounded my-1" />
      </div>

      <div className="mb-4">
        <h4 className="font-semibold">Education</h4>
        {education.map((ed, i) => (
          <div key={i} className="grid grid-cols-3 gap-2 my-1">
            <input value={ed.degree} onChange={(e) => updateEdu(i, "degree", e.target.value)} placeholder="Degree" className="p-2 border rounded" />
            <input value={ed.institution} onChange={(e) => updateEdu(i, "institution", e.target.value)} placeholder="Institution" className="p-2 border rounded" />
            <input value={ed.year} onChange={(e) => updateEdu(i, "year", e.target.value)} placeholder="Year" className="p-2 border rounded" />
          </div>
        ))}
        <button onClick={addEdu} className="mt-2 px-3 py-1 border rounded">+ Add Education</button>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold">Experience</h4>
        {experience.map((ex, i) => (
          <div key={i} className="grid grid-cols-4 gap-2 my-1">
            <input value={ex.role} onChange={(e) => updateExp(i, "role", e.target.value)} placeholder="Role" className="p-2 border rounded" />
            <input value={ex.company} onChange={(e) => updateExp(i, "company", e.target.value)} placeholder="Company" className="p-2 border rounded" />
            <input value={ex.from} onChange={(e) => updateExp(i, "from", e.target.value)} placeholder="From" className="p-2 border rounded" />
            <input value={ex.to} onChange={(e) => updateExp(i, "to", e.target.value)} placeholder="To" className="p-2 border rounded" />
          </div>
        ))}
        <button onClick={addExp} className="mt-2 px-3 py-1 border rounded">+ Add Experience</button>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold">Skills (comma-separated)</h4>
        <input value={skills} onChange={(e) => setSkills(e.target.value)} className="w-full p-2 border rounded" />
      </div>
    </div>
  );
}
