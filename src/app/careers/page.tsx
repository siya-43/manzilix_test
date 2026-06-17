"use client";

import { useState } from "react";
import Link from "next/link";
import { careers } from "@/data/careers";

export default function CareersPage() {
  const [search, setSearch] = useState("");

  const filteredCareers = careers.filter(
    (career) =>
      career.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      career.category
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            Career Explorer 🚀
          </h1>

          <p className="text-slate-400 mt-2">
            Explore careers, salary ranges,
            skills, roadmaps, and top colleges.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search careers..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full p-4 rounded-xl bg-slate-900 border border-slate-800 text-white outline-none focus:border-blue-500"
          />
        </div>

        {/* Career Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCareers.map((career) => (
            <Link
              key={career.slug}
              href={`/careers/${career.slug}`}
            >
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition cursor-pointer h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-blue-600 rounded-full text-sm">
                    {career.category}
                  </span>
                </div>

                <h2 className="text-2xl font-bold mb-3">
                  {career.title}
                </h2>

                <p className="text-slate-400 mb-4 line-clamp-3">
                  {career.description}
                </p>

                <div className="mb-4">
                  <p className="text-sm text-slate-500">
                    Average Salary
                  </p>

                  <p className="text-green-400 font-semibold">
                    {career.salary}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 mb-2">
                    Top Skills
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {career.skills
                      .slice(0, 3)
                      .map((skill) => (
                        <span
                          key={skill}
                          className="bg-slate-800 px-2 py-1 rounded-md text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredCareers.length === 0 && (
          <div className="text-center mt-10 text-slate-400">
            No careers found.
          </div>
        )}
      </div>
    </main>
  );
}