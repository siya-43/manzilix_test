import { careers } from "@/data/careers";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CareerDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const career = careers.find(
    (career) => career.slug === slug
  );

  if (!career) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <span className="bg-blue-600 px-4 py-2 rounded-full text-sm">
            {career.category}
          </span>

          <h1 className="text-5xl font-bold mt-4 mb-4">
            {career.title}
          </h1>

          <p className="text-slate-400 text-lg">
            {career.description}
          </p>
        </div>

        {/* Salary */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold mb-2">
            💰 Average Salary
          </h2>

          <p className="text-green-400 text-xl font-semibold">
            {career.salary}
          </p>
        </div>

        {/* Skills */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">
            🛠 Required Skills
          </h2>

          <div className="flex flex-wrap gap-3">
            {career.skills.map((skill) => (
              <span
                key={skill}
                className="bg-slate-800 px-4 py-2 rounded-lg"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Roadmap */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">
            🛣 Career Roadmap
          </h2>

          <div className="space-y-4">
            {career.roadmap.map((step, index) => (
              <div
                key={index}
                className="flex items-start gap-4"
              >
                <div className="bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>

                <div className="pt-1">
                  {step}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Colleges */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-4">
            🎓 Top Colleges
          </h2>

          <ul className="space-y-3">
            {career.colleges.map((college) => (
              <li
                key={college}
                className="bg-slate-800 p-3 rounded-lg"
              >
                {college}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}