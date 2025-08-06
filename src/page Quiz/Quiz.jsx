import React, { useState } from "react";

const quizData = [
  {
    question: "Waa kuma madaxweynaha hadda ee Soomaaliya?",
    options: ["Hassan Sheikh Mohamud", "Farmaajo", "Sheikh Shariif", "Abdullahi Yusuf"],
    answer: "Hassan Sheikh Mohamud",
  },
  {
    question: "Waa maxay webiga ugu dheer Soomaaliya?",
    options: ["Webiga Jubba", "Webiga Shabelle", "Webiga Nile", "Webiga Tana"],
    answer: "Webiga Shabelle",
  },
  {
    question: "Goorma ayay Soomaaliya xornimada qaadatay?",
    options: ["1960", "1956", "1977", "1991"],
    answer: "1960",
  },
  {
    question: "Waa tee caasimadda Soomaaliya?",
    options: ["Hargeysa", "Kismayo", "Mogadishu", "Baydhabo"],
    answer: "Mogadishu",
  },
  {
    question: "Waa kuma aabaha fanka Soomaaliyeed?",
    options: ["Magool", "Hanuuniye", "K'naan", "Abdullahi Qarshe"],
    answer: "Abdullahi Qarshe",
  },
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (option) => {
    if (option === quizData[currentQuestion].answer) {
      setScore(score + 1);
    }

    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 ">
      <div className="bg-white text-black p-8 rounded-lg shadow-lg w-full max-w-md">
        {!isFinished ? (
          <>
            <h2 className="text-xl font-semibold mb-6">
              Su'aal {currentQuestion + 1} ka mid ah {quizData.length}
            </h2>
            <p className="text-lg font-medium mb-4">
              {quizData[currentQuestion].question}
            </p>
            <div className="space-y-3">
              {quizData[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="block w-full text-left px-4 py-2 bg-blue-100 hover:bg-blue-200 rounded transition"
                >
                  {option}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-center mb-4">Imtixaanka wuu dhammaaday!</h2>
            <p className="text-center text-lg mb-6">
              Waxaad ka heshay {score} ka mid ah {quizData.length}
            </p>
            <button
              onClick={restartQuiz}
              className="block mx-auto bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition"
            >
              Dib u bilaaw
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Quiz;
