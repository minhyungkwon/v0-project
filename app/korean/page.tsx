"use client"

import { GameLayout } from "@/components/game-layout"
import { useState, useEffect } from "react"
import { useGameStore } from "@/lib/game-store"
import { getProblemsForSubject, koreanWordEmojis } from "@/lib/game-data"
import { subjectConfig } from "@/lib/subject-config"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, XCircle, ArrowRight, Star } from "lucide-react"
import confetti from "canvas-confetti"
import type { KoreanProblem } from "@/lib/types"

export default function KoreanPage() {
  const config = subjectConfig.korean
  const { progress, addXP, recordAnswer } = useGameStore()
  const subProgress = progress.subjectProgress.korean

  const [problems, setProblems] = useState<KoreanProblem[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([])

  useEffect(() => {
    const allProblems = getProblemsForSubject("korean") as KoreanProblem[]
    const shuffled = [...allProblems].sort(() => Math.random() - 0.5)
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

    recordAnswer("korean", correct)
    if (correct) {
      addXP("korean", currentProblem.xpReward)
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
      const allProblems = getProblemsForSubject("korean") as KoreanProblem[]
      const shuffled = [...allProblems].sort(() => Math.random() - 0.5)
      setProblems(shuffled)
      setCurrentIndex(0)
    }
  }

  if (!currentProblem) {
    return (
      <GameLayout
        subject="korean"
        title={config.name}
        subtitle={config.description}
        gradient="from-red-100 via-pink-100 to-orange-100"
      >
        <div className="text-center py-12">
          <div className="text-6xl mb-4">{config.icon}</div>
          <p className="text-xl text-gray-600">문제를 불러오는 중...</p>
        </div>
      </GameLayout>
    )
  }

  const currentEmoji = koreanWordEmojis[currentProblem.question] || "❓"

  return (
    <GameLayout
      subject="korean"
      title={config.name}
      subtitle={config.description}
      gradient="from-red-100 via-pink-100 to-orange-100"
    >
      {/* Progress Info */}
      <Card className="mb-4 sm:mb-6 border-4 border-red-300 bg-white">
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
                <span className="font-bold text-red-600">
                  {currentIndex + 1} / {problems.length}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="relative">
        <Card className="mb-4 sm:mb-6 border-4 border-red-400 bg-gradient-to-br from-white to-red-50">
          <CardContent className="p-6 sm:p-8 lg:p-12">
            <div className="text-center">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 leading-relaxed">
                이 그림은 무엇일까요?
              </h2>
              <div className="flex items-center justify-center w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 mx-auto rounded-2xl border-4 border-red-300 bg-white shadow-lg">
                <span className="text-6xl sm:text-7xl lg:text-9xl">{currentEmoji}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-4 sm:mb-6">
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
                className={`flex-1 h-16 sm:h-20 text-lg sm:text-xl font-bold border-4 transition-all ${
                  showCorrect
                    ? "bg-green-500 border-green-600 text-white hover:bg-green-500"
                    : showWrong
                      ? "bg-red-500 border-red-600 text-white hover:bg-red-500"
                      : isSelected
                        ? "bg-red-400 border-red-500 text-white"
                        : "bg-white border-red-300 text-gray-800 hover:bg-red-100 hover:border-red-400"
                }`}
              >
                <span className="flex items-center justify-center gap-2 w-full">
                  {option}
                  {showCorrect && <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6" />}
                  {showWrong && <XCircle className="h-5 w-5 sm:h-6 sm:w-6" />}
                </span>
              </Button>
            )
          })}
        </div>

        {showFeedback && (
          <div className="absolute inset-0 flex items-center justify-center z-10 px-4">
            <Card
              className={`border-4 shadow-2xl w-full max-w-md ${isCorrect ? "border-green-400 bg-green-50" : "border-orange-400 bg-orange-50"}`}
            >
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col items-center gap-3 sm:gap-4">
                  {isCorrect ? (
                    <>
                      <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-green-500 rounded-full">
                        <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                      </div>
                      <div className="text-center">
                        <p className="text-2xl sm:text-3xl font-bold text-green-700">정답이에요!</p>
                        <p className="text-lg sm:text-xl text-green-600 mt-1">+{currentProblem.xpReward} XP</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-orange-500 rounded-full">
                        <XCircle className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                      </div>
                      <div className="text-center">
                        <p className="text-2xl sm:text-3xl font-bold text-orange-700">아쉬워요!</p>
                        <p className="text-lg sm:text-xl text-orange-600 mt-1">정답: {currentProblem.correctAnswer}</p>
                      </div>
                    </>
                  )}
                  <Button
                    onClick={handleNext}
                    size="lg"
                    className="mt-2 bg-gradient-to-r from-red-400 to-red-600 hover:from-red-500 hover:to-red-700 text-white font-bold border-0 h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg"
                  >
                    다음 문제 <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </GameLayout>
  )
}
