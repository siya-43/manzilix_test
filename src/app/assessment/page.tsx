"use client";

import { useState } from "react";
import { questions } from "@/data/questions";
import { useRouter } from "next/navigation";

export default function AssessmentPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const router = useRouter();

  const question = questions[currentQuestion];

  const progress =
    ((currentQuestion + 1) / questions.length) * 100;
  const handleAnswer = (option: string) => {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: option,
    }));

    if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
    } else {
        localStorage.setItem(
            "assessmentAnswers",
            JSON.stringify({
                ...answers,
                [question.id]: option,
            })
    );

  router.push("/results");
}
  };
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="max-w-3xl w-full">

        <div className="mb-8">
          <div className="flex justify-between text-sm text-slate-400 mb-2">
            <span>
              Question {currentQuestion + 1} of {questions.length}
            </span>

            <span>
              {Math.round(progress)}%
            </span>
          </div>

          <div className="w-full h-2 bg-slate-800 rounded-full">
            <div
              className="h-2 bg-blue-500 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">

          <h2 className="text-3xl font-bold mb-8">
            {question.question}
          </h2>

          <div className="space-y-4">
            {question.options.map((option) => (
                <button
                    key={option.text}
                    onClick={() => handleAnswer(option.category)}
                    className="w-full p-4 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 transition text-left"
                >
                    {option.text}
                </button>
            ))}
          </div>

          {/* <pre className="mt-8 text-xs text-slate-500">
            {JSON.stringify(answers, null, 2)}
          </pre> */}

          <div className="flex justify-between mt-10">

            <button
              onClick={() =>
                setCurrentQuestion(
                  Math.max(currentQuestion - 1, 0)
                )
              }
              className="px-6 py-3 border border-slate-700 rounded-xl"
            >
              Previous
            </button>

            <button
              onClick={() =>
                setCurrentQuestion(
                  Math.min(
                    currentQuestion + 1,
                    questions.length - 1
                  )
                )
              }
              className="px-6 py-3 bg-blue-600 rounded-xl"
            >
              Next
            </button>

          </div>

        </div>

      </div>
    </main>
  );
}