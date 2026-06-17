export default function Testimonials() {
  const testimonials = [
    {
      name: "Aarav Sharma",
      role: "Engineering Aspirant",
      text: "Manzilix helped me understand which branch actually matched my interests instead of blindly following trends.",
    },
    {
      name: "Priya Verma",
      role: "Class 12 Student",
      text: "The mentorship sessions gave me clarity about college life and placements that I couldn't find online.",
    },
    {
      name: "Rohan Gupta",
      role: "Future Entrepreneur",
      text: "The AI recommendations were surprisingly accurate and helped me explore careers I never considered.",
    },
  ];

  return (
    <section className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            What Students Say
          </h2>

          <p className="text-slate-400 mt-4">
            Stories from students who found clarity through guidance.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300"
            >
              <div className="text-yellow-400 text-xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-slate-300 mb-6">
                "{item.text}"
              </p>

              <div>
                <h4 className="font-semibold text-lg">
                  {item.name}
                </h4>

                <p className="text-slate-500 text-sm">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}