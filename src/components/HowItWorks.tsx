export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Take Assessment",
      description:
        "Answer questions about your interests, skills, and goals.",
    },
    {
      number: "02",
      title: "AI Analysis",
      description:
        "Our AI evaluates your profile and identifies suitable paths.",
    },
    {
      number: "03",
      title: "Get Expert Guidance",
      description:
        "Connect with mentors and counselors for personalized advice.",
    },
    {
      number: "04",
      title: "Choose with Confidence",
      description:
        "Select the right career, branch, and college for your future.",
    },
  ];

  return (
    <section className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            How <span className="text-blue-500">Manzilix</span> Works
          </h2>

          <p className="text-slate-400 mt-4">
            A simple process to make one of life's biggest decisions.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300"
            >
              <div className="text-blue-500 text-4xl font-bold mb-6">
                {step.number}
              </div>

              <h3 className="text-xl font-semibold mb-4">
                {step.title}
              </h3>

              <p className="text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}