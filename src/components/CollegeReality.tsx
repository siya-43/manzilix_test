export default function CollegeReality() {
  const features = [
    {
      title: "Talk to Professors",
      description:
        "Interact with experienced professors and understand academics beyond brochures.",
      icon: "🎓",
    },
    {
      title: "Real Student Experiences",
      description:
        "Learn directly from students about their college journey and challenges.",
      icon: "🎤",
    },
    {
      title: "Placement Reality",
      description:
        "Get genuine insights into placements, internships, and career opportunities.",
      icon: "📊",
    },
    {
      title: "Campus Life Insights",
      description:
        "Understand hostel life, clubs, culture, and everything beyond academics.",
      icon: "🏫",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Know the <span className="text-blue-500">Reality</span>
            <br />
            Before You Choose
          </h2>

          <p className="text-slate-400 mt-5 max-w-3xl mx-auto">
            Most students choose colleges based on advertisements and rankings.
            Manzilix helps you understand the actual college experience before
            making one of the biggest decisions of your life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition"
            >
              <div className="text-5xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}