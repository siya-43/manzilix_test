export default function Stats() {
  const stats = [
    {
      number: "10+",
      label: "Students Guided",
    },
    {
      number: "500+",
      label: "Colleges Covered",
    },
    {
      number: "100+",
      label: "Expert Mentors",
    },
    {
      number: "95%",
      label: "Student Satisfaction",
    },
  ];

  return (
    <section className="py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center"
            >
              <h2 className="text-4xl font-bold text-blue-500">
                {stat.number}
              </h2>

              <p className="mt-3 text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}