"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [topCareer, setTopCareer] = useState("Not Available");

  useEffect(() => {
    const career =
      localStorage.getItem("topCareer") || "Not Available";
    setTopCareer(career);
  }, []);

  const careerSuggestions: Record<string, string[]> = {
    Technology: [
      "Software Engineer",
      "Data Scientist",
      "AI Engineer",
      "Cybersecurity Analyst",
    ],
    Business: [
      "Entrepreneur",
      "Marketing Manager",
      "Business Consultant",
      "Financial Analyst",
    ],
    Healthcare: [
      "Doctor",
      "Physiotherapist",
      "Pharmacist",
      "Healthcare Administrator",
    ],
    Creative: [
      "Graphic Designer",
      "UI/UX Designer",
      "Content Creator",
      "Animator",
    ],
  };

  const recommendedCareers =
    careerSuggestions[topCareer] || [];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 mb-8 shadow-lg">
          <h1 className="text-4xl font-bold mb-2">
            Welcome Back 👋
          </h1>

          <p className="text-lg text-gray-100">
            Every Step Towards the Destination
          </p>

          <p className="mt-4 text-gray-200">
            Continue your career journey with
            Manzilix.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h2 className="text-gray-400 text-sm">
              Assessment Status
            </h2>

            <p className="text-2xl font-bold mt-2">
              Completed ✅
            </p>
          </div>

          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h2 className="text-gray-400 text-sm">
              Top Career Match
            </h2>

            <p className="text-2xl font-bold mt-2 text-blue-400">
              {topCareer}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            Quick Actions
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <button
              onClick={() =>
                router.push("/assessment")
              }
              className="bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:border-blue-500 transition"
            >
              <div className="text-4xl mb-3">🚀</div>
              <h3 className="font-semibold">
                Take Assessment
              </h3>
            </button>

            <button
              onClick={() =>
                router.push("/results")
              }
              className="bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:border-green-500 transition"
            >
              <div className="text-4xl mb-3">📄</div>
              <h3 className="font-semibold">
                View Results
              </h3>
            </button>

            <button
              onClick={() =>
                router.push("/counselor")
              }
              className="bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:border-purple-500 transition"
            >
              <div className="text-4xl mb-3">🤖</div>
              <h3 className="font-semibold">
                AI Counselor
              </h3>
            </button>

            <button
              onClick={() =>
                router.push("/careers")
              }
              className="bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:border-yellow-500 transition"
            >
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="font-semibold">
                Career Explorer
              </h3>
            </button>
          </div>
        </div>

        {/* Recommended Careers */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            Recommended Careers
          </h2>

          {recommendedCareers.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {recommendedCareers.map(
                (career, index) => (
                  <div
                    key={index}
                    className="bg-gray-800 p-4 rounded-xl"
                  >
                    {career}
                  </div>
                )
              )}
            </div>
          ) : (
            <p className="text-gray-400">
              Complete the assessment to get
              career recommendations.
            </p>
          )}
        </div>

        {/* AI Counselor CTA */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-3">
            Need Personalized Guidance?
          </h2>

          <p className="text-gray-100 mb-6">
            Chat with the Manzilix AI Counselor
            for career advice, branch selection,
            college recommendations, and
            roadmaps.
          </p>

          <button
            onClick={() =>
              router.push("/counselor")
            }
            className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            Start Chat →
          </button>
        </div>
      </div>
    </div>
  );
}