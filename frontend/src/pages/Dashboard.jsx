import React, { useEffect, useState } from "react";
import { get, post, del } from "../api";
import ResumeForm from "./ResumeForm";

export default function Dashboard({ token, setToken, user, setUser }) {
  const [resumes, setResumes] = useState({});
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    const data = await get("/resume", token);
    setResumes(data || {});
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id) {
    if (!confirm("Delete this resume?")) return;
    await del(`/resume/${id}`, token);
    load();
  }

  function handleLogout() {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  async function downloadPDF(id) {
    const blob = await get(`/resume/${id}/pdf`, token);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `resume-${id}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex">
      <aside className="w-64 h-screen bg-white p-4 border-r">
        <div className="font-bold mb-4">Welcome, {user?.name || user?.email}</div>
        <button
          onClick={() => { setShowForm(true); setEditing(null); }}
          className="w-full bg-blue-600 text-white py-2 rounded mb-2"
        >
          New Resume
        </button>
        <button onClick={handleLogout} className="w-full border py-2 rounded">
          Logout
        </button>
      </aside>

      <main className="flex-1 p-6">
        {showForm ? (
          <ResumeForm
            token={token}
            resume={editing}
            onDone={() => { setShowForm(false); load(); }}
            onCancel={() => setShowForm(false)}
          />
        ) : (
          <>
            <h2 className="text-xl font-semibold mb-4">Your Resumes</h2>
            <div className="grid gap-3">
              {Object.entries(resumes).length === 0 && <div className="text-gray-500">No resumes yet.</div>}
              {Object.entries(resumes).map(([id, r]) => (
                <div key={id} className="p-4 bg-white rounded shadow flex justify-between items-center">
                  <div>
                    <div className="font-semibold">{r.title || "Untitled"}</div>
                    <div className="text-sm text-gray-500">{r.personal?.name || ""}</div>
                  </div>
                  <div className="space-x-2">
                    <button onClick={() => { setEditing(r); setShowForm(true); }} className="px-3 py-1 border rounded">Edit</button>
                    <button onClick={() => downloadPDF(id)} className="px-3 py-1 border rounded">Download PDF</button>
                    <button onClick={() => handleDelete(id)} className="px-3 py-1 text-red-600">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
