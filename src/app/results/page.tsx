"use client";

import { useEffect, useState } from "react";
import { jsPDF } from "jspdf";

const careerData = {
  Technology: {
    description:
      "You enjoy solving problems, working with technology, logical thinking, and building innovative solutions. Your answers indicate strong interest in analytical and technical fields.",
    careers: [
      "Software Engineer",
      "AI Engineer",
      "Data Scientist",
    ],
    branches: [
      "Computer Science Engineering",
      "Artificial Intelligence & Machine Learning",
      "Information Technology",
    ],
    colleges: [
      "IIT Delhi",
      "IIT Bombay",
      "NIT Trichy",
      "VIT Vellore",
      "SRM University",
    ],
    roadmap: [
        "Learn Programming Basics",
        "Prepare for JEE or Engineering Entrance Exams",
        "Pursue B.Tech in Computer Science",
        "Build Projects & Internships",
        "Become a Software Engineer",
    ],
  },

  Business: {
    description:
      "You enjoy leadership, decision-making, entrepreneurship, and understanding how organizations grow and succeed.",
    careers: [
      "Entrepreneur",
      "Product Manager",
      "Business Consultant",
    ],
    branches: [
      "BBA",
      "Management Studies",
      "Commerce",
    ],
    colleges: [
      "SRCC",
      "Christ University",
      "NMIMS",
      "Symbiosis",
      "St. Xavier's College",
    ],
    roadmap: [
        "Develop Business & Leadership Skills",
        "Pursue BBA/B.Com",
        "Participate in Internships",
        "Learn Marketing & Finance",
        "Become a Business Professional",
    ],  
},

  Healthcare: {
    description:
      "You are interested in helping people, understanding health, and making a positive impact on society through care and service.",
    careers: [
      "Doctor",
      "Psychologist",
      "Physiotherapist",
    ],
    branches: [
      "MBBS",
      "BPT",
      "Psychology",
    ],
    colleges: [
      "AIIMS Delhi",
      "CMC Vellore",
      "JIPMER",
      "KGMU",
      "Maulana Azad Medical College",
    ],
    roadmap: [
        "Develop Business & Leadership Skills",
        "Pursue BBA/B.Com",
        "Participate in Internships",
        "Learn Marketing & Finance",
        "Become a Business Professional",
    ],
  },

  Creative: {
    description:
      "You enjoy creativity, design, storytelling, and expressing ideas in unique ways through visual and digital mediums.",
    careers: [
      "UI/UX Designer",
      "Animator",
      "Content Creator",
    ],
    branches: [
      "Design",
      "Animation",
      "Fine Arts",
    ],
    colleges: [
      "NID Ahmedabad",
      "MIT Institute of Design",
      "Pearl Academy",
      "Srishti Institute",
      "IDC IIT Bombay",
    ],
    roadmap: [
        "Build Creative Skills",
        "Learn Design/Animation Tools",
        "Create a Portfolio",
        "Work on Real Projects",
        "Become a Creative Professional",
    ],
  },
};

export default function ResultsPage() {
  const [scores, setScores] = useState<Record<string, number>>({});
  const [topCategory, setTopCategory] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("assessmentAnswers");

    if (!stored) return;

    const answers = JSON.parse(stored);

    const counts: Record<string, number> = {};

    Object.values(answers).forEach((category) => {
      counts[category as string] =
        (counts[category as string] || 0) + 1;
    });

    const total = Object.keys(answers).length;

    const percentages: Record<string, number> = {};

    Object.entries(counts).forEach(([category, count]) => {
      percentages[category] = Math.round(
        (count / total) * 100
      );
    });

    const winner = Object.entries(percentages).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0];

    setTopCategory(winner || "");

    localStorage.setItem(
        "topCareer",
        winner || ""
    );

    setScores(percentages);
  }, []);

  const sortedScores = Object.entries(scores).sort(
    (a, b) => b[1] - a[1]
  );

  const recommendation =
    careerData[topCategory as keyof typeof careerData];
  
const downloadReport = () => {
  if (!recommendation) return;

  const doc = new jsPDF();

  const img = new Image();
  img.src = "/logo.jpeg";

  img.onload = () => {
    // Logo
    doc.addImage(img, "JPEG", 15, 10, 25, 25);

    // Header
    doc.setFontSize(22);
    doc.text("Manzilix Career Report", 50, 20);

    doc.setFontSize(10);
    doc.text("Every Step Towards the Destination", 50, 28);

    doc.line(15, 40, 195, 40);

    let y = 55;

    // Top Match
    doc.setFontSize(16);
    doc.text(`Top Career Match: ${topCategory}`, 15, y);

    y += 12;

    // Description
    doc.setFontSize(12);
    doc.text("Why This Career Fits You", 15, y);

    y += 8;

    const descriptionLines = doc.splitTextToSize(
      recommendation.description,
      170
    );

    doc.text(descriptionLines, 15, y);

    y += descriptionLines.length * 6 + 10;

    // Careers
    doc.text("Recommended Careers", 15, y);
    y += 8;

    recommendation.careers.forEach((career) => {
      doc.text(`• ${career}`, 20, y);
      y += 7;
    });

    y += 5;

    // Branches
    doc.text("Recommended Branches", 15, y);
    y += 8;

    recommendation.branches.forEach((branch) => {
      doc.text(`• ${branch}`, 20, y);
      y += 7;
    });

    y += 5;

    // Colleges
    doc.text("Suggested Colleges", 15, y);
    y += 8;

    recommendation.colleges.forEach((college) => {
      doc.text(`• ${college}`, 20, y);
      y += 7;
    });

    y += 5;

    // Roadmap
    doc.text("Career Roadmap", 15, y);
    y += 8;

    recommendation.roadmap.forEach((step, index) => {
      doc.text(`${index + 1}. ${step}`, 20, y);
      y += 7;
    });

    // Footer
    doc.setFontSize(10);
    doc.text("Generated by Manzilix", 15, 285);

    doc.save("Manzilix-Career-Report.pdf");
  };
};
    
    return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-3">
          Your Career Assessment
        </h1>

        <p className="text-slate-400 mb-10">
          Based on your responses, here are your career matches.
        </p>

        {/* Top Match */}
        {topCategory && (
          <div className="bg-blue-600 rounded-2xl p-8 mb-6">
            <h2 className="text-xl font-medium mb-2">
              🎯 Top Career Match
            </h2>

            <p className="text-4xl font-bold">
              {topCategory}
            </p>
          </div>
        )}

        {/* Why This Career Fits You */}
        {recommendation && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">
              📝 Why {topCategory} Fits You
            </h2>

            <p className="text-slate-300 leading-relaxed">
              {recommendation.description}
            </p>
          </div>
        )}

        {/* Percentages */}
        <div className="space-y-4 mb-10">
          {sortedScores.map(([category, percentage]) => (
            <div
              key={category}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
            >
              <div className="flex justify-between mb-3">
                <span className="font-semibold text-lg">
                  {category}
                </span>

                <span className="text-blue-400 font-bold">
                  {percentage}%
                </span>
              </div>

              <div className="w-full h-3 bg-slate-800 rounded-full">
                <div
                  className="h-3 bg-blue-500 rounded-full"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Recommended Careers */}
        {recommendation && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">
              💼 Recommended Careers
            </h2>

            <ul className="space-y-2">
              {recommendation.careers.map((career) => (
                <li key={career}>• {career}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Recommended Branches */}
        {recommendation && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">
              🎓 Recommended Branches
            </h2>

            <ul className="space-y-2">
              {recommendation.branches.map((branch) => (
                <li key={branch}>• {branch}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Suggested Colleges */}
        {recommendation && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">
              🏫 Suggested Colleges
            </h2>

            <ul className="space-y-2">
              {recommendation.colleges.map((college) => (
                <li key={college}>• {college}</li>
              ))}
            </ul>
          </div>
        )}

        {recommendation && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
                <h2 className="text-2xl font-semibold mb-4">
                    🛣️ Career Roadmap
                </h2>

                <div className="space-y-3">
                    {recommendation.roadmap.map((step, index) => (
                        <div
                            key={step}
                            className="flex items-center gap-3"
                        >
                            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold">
                                {index + 1}
                            </div>

                            <p>{step}</p>
                        </div>
                    ))}
                </div>
            </div>
        )}

        <div className="text-center mb-8">
            <button
                onClick={downloadReport}
                className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
            >
                📄   Download Career Report
            </button>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold mb-3">
            Still Confused?
          </h2>

          <p className="mb-6">
            Talk to a mentor and get personalized guidance.
          </p>

          <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold">
            Talk to a Mentor
          </button>
        </div>
      </div>
    </main>
  );
}
