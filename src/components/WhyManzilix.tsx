export default function WhyManzilix() {
  const features = [
    {
      icon: "🎯",
      title: "Personalized Guidance",
      description:
        "Get recommendations based on your interests, strengths, and goals.",
    },
    {
      icon: "🤖",
      title: "AI Career Analysis",
      description:
        "Our AI identifies the careers and branches that fit you best.",
    },
    {
      icon: "🏫",
      title: "College Reality Check",
      description:
        "Understand the actual college experience beyond advertisements.",
    },
    {
      icon: "👨‍🏫",
      title: "Expert Mentorship",
      description:
        "Connect with counselors, mentors, and professors directly.",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Why Choose
            <span className="text-blue-500"> Manzilix?</span>
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            We help students make informed decisions through AI,
            mentorship, and real-world college insights.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300"
            >
              <div className="text-5xl mb-6">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold mb-4">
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