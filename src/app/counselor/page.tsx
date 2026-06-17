"use client";

import { useState } from "react";

export default function CounselorPage() {
const [question, setQuestion] = useState("");
const [answer, setAnswer] = useState("");
const [loading, setLoading] = useState(false);

const handleAsk = async () => {
if (!question.trim()) return;


setLoading(true);
setAnswer("");

try {
    const careerType =
        localStorage.getItem("topCareer") || "Unknown";

    const response = await fetch("/api/counselor", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            question,
            careerType,
        }),
    });

  const data = await response.json();

  setAnswer(data.answer);
} catch (error) {
  setAnswer("Something went wrong. Please try again.");
}

setLoading(false);


};

return ( <main className="min-h-screen bg-slate-950 text-white px-6 py-12"> <div className="max-w-3xl mx-auto"> <h1 className="text-5xl font-bold mb-4">
AI Career Counselor </h1>


    <p className="text-slate-400 mb-8">
      Ask anything about careers, colleges, branches, skills, placements,
      or future opportunities.
    </p>

    <textarea
      value={question}
      onChange={(e) => setQuestion(e.target.value)}
      placeholder="Example: Which engineering branch is best for AI?"
      className="w-full h-40 bg-slate-900 border border-slate-800 rounded-xl p-4 outline-none"
    />

    <button
      onClick={handleAsk}
      disabled={loading}
      className="mt-4 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl disabled:opacity-50"
    >
      {loading ? "Thinking..." : "Ask Manzilix AI"}
    </button>

    {answer && (
      <div className="mt-8 bg-slate-900 border border-slate-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-3">
          Answer
        </h2>

        <p className="leading-relaxed whitespace-pre-wrap">
          {answer}
        </p>
      </div>
    )}
  </div>
</main>


);
}
