"use client"

import { GameLayout } from "@/components/game-layout"
import { useState, useEffect } from "react"
import { useGameStore } from "@/lib/game-store"
import { mathProblems } from "@/lib/game-data"
import { subjectConfig } from "@/lib/subject-config"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, XCircle, ArrowRight, Star } from "lucide-react"
import confetti from "canvas-confetti"
import type { MathProblem } from "@/lib/types"

export default function MathPage() {
  const config = subjectConfig.math
  const { progress, addXP, recordAnswer } = useGameStore()
  const subProgress = progress.subjectProgress.math

  const [problems, setProblems] = useState<MathProblem[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([])

  useEffect(() => {
    const shuffled = [...mathProblems].sort(() => Math.random() - 0.5)
    setProblems(shuffled)
  }, [])

  const currentProblem = problems[currentIndex]

  useEffect(() => {
    if (currentProblem) {
      const shuffled = [...currentProblem.options].sort(() => Math.random() - 0.5)
      setShuffledOptions(shuffled)
    }
  }, [currentProblem])

  const handleAnswer = (answer: string) => {
    if (showFeedback) return

    setSelectedAnswer(answer)
    const correct = answer === currentProblem.correctAnswer
    setIsCorrect(correct)
    setShowFeedback(true)

    recordAnswer("math", correct)
    if (correct) {
      addXP("math", currentProblem.xpReward)
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      })
    }
  }

  const handleNext = () => {
    setSelectedAnswer(null)
    setIsCorrect(null)
    setShowFeedback(false)

    if (currentIndex < problems.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      const shuffled = [...mathProblems].sort(() => Math.random() - 0.5)
      setProblems(shuffled)
      setCurrentIndex(0)
    }
  }

  if (!currentProblem || shuffledOptions.length === 0) {
    return (
      <GameLayout
        subject="math"
        title={config.name}
        subtitle={config.description}
        gradient="from-blue-100 via-cyan-100 to-sky-100"
      >
        <div className="text-center py-12">
          <div className="text-6xl mb-4">{config.icon}</div>
          <p className="text-xl text-gray-600">문제를 불러오는 중...</p>
        </div>
      </GameLayout>
    )
  }

  return (
    <GameLayout
      subject="math"
      title={config.name}
      subtitle={config.description}
      gradient="from-blue-100 via-cyan-100 to-sky-100"
    >
      {/* Progress Info */}
      <Card className="mb-4 sm:mb-6 border-4 border-blue-300 bg-white">
        <CardContent className="p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Star className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500 fill-yellow-500" />
                <span className="font-bold text-sm sm:text-base text-gray-700">{subProgress.xp} XP</span>
              </div>
              <div className="h-4 sm:h-6 w-px bg-gray-300" />
              <div className="text-xs sm:text-sm">
                <span className="text-gray-600">문제:</span>{" "}
                <span className="font-bold text-blue-600">
                  {currentIndex + 1} / {problems.length}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Question Card */}
      <Card className="mb-4 sm:mb-6 border-4 border-blue-400 bg-gradient-to-br from-white to-blue-50 relative">
        <CardContent className="p-6 sm:p-8 lg:p-12">
          <div className="text-center">
            {currentProblem.isEmoji && currentProblem.visualization ? (
              <>
                <div className="text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4 tracking-wider leading-relaxed">
                  {currentProblem.visualization}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">{currentProblem.question}</h2>
              </>
            ) : (
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800">{currentProblem.question}</h2>
            )}
          </div>
        </CardContent>

        {showFeedback && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg px-4">
            <Card
              className={`border-4 max-w-md w-full ${isCorrect ? "border-green-400 bg-green-50" : "border-orange-400 bg-orange-50"}`}
            >
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3 sm:gap-4">
                  {isCorrect ? (
                    <>
                      <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-full">
                        <CheckCircle2 className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                      </div>
                      <div>
                        <p className="text-xl sm:text-2xl font-bold text-green-700">정답이에요!</p>
                        <p className="text-sm sm:text-base text-green-600">+{currentProblem.xpReward} XP</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-orange-500 rounded-full">
                        <XCircle className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                      </div>
                      <div>
                        <p className="text-xl sm:text-2xl font-bold text-orange-700">아쉬워요!</p>
                        <p className="text-sm sm:text-base text-orange-600">정답: {currentProblem.correctAnswer}</p>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
        {shuffledOptions.map((option, index) => {
          const isSelected = selectedAnswer === option
          const isCorrectAnswer = option === currentProblem.correctAnswer
          const showCorrect = showFeedback && isCorrectAnswer
          const showWrong = showFeedback && isSelected && !isCorrect

          return (
            <Button
              key={index}
              onClick={() => handleAnswer(option)}
              disabled={showFeedback}
              className={`h-16 sm:h-20 text-2xl sm:text-3xl font-bold border-4 transition-all ${
                showCorrect
                  ? "bg-green-500 border-green-600 text-white hover:bg-green-500"
                  : showWrong
                    ? "bg-red-500 border-red-600 text-white hover:bg-red-500"
                    : isSelected
                      ? "bg-blue-400 border-blue-500 text-white"
                      : "bg-white border-blue-300 text-gray-800 hover:bg-blue-100 hover:border-blue-400"
              }`}
            >
              <span className="flex items-center gap-1 sm:gap-2">
                {option}
                {showCorrect && <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6" />}
                {showWrong && <XCircle className="h-5 w-5 sm:h-6 sm:w-6" />}
              </span>
            </Button>
          )
        })}
      </div>

      {/* Next Button */}
      {showFeedback && (
        <div className="flex justify-center">
          <Button
            onClick={handleNext}
            size="lg"
            className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white font-bold border-0 h-12 sm:h-14 px-6 sm:px-8 text-lg sm:text-xl"
          >
            다음 문제 <ArrowRight className="ml-2 h-5 w-5 sm:h-6 sm:w-6" />
          </Button>
        </div>
      )}
    </GameLayout>
  )
}
