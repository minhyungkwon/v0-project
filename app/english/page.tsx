"use client"

import { GameLayout } from "@/components/game-layout"
import { useState, useEffect } from "react"
import { useGameStore } from "@/lib/game-store"
import { getProblemsForSubject } from "@/lib/game-data"
import { subjectConfig } from "@/lib/subject-config"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, XCircle, ArrowRight, Star, BookOpen } from "lucide-react"
import confetti from "canvas-confetti"
import type { EnglishProblem } from "@/lib/types"

export default function EnglishPage() {
  const config = subjectConfig.english
  const { progress, addXP, recordAnswer } = useGameStore()
  const subProgress = progress.subjectProgress.english

  const [problems, setProblems] = useState<EnglishProblem[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  useEffect(() => {
    const allProblems = getProblemsForSubject("english", subProgress.currentDifficulty) as EnglishProblem[]
    const shuffled = [...allProblems].sort(() => Math.random() - 0.5)
    setProblems(shuffled)
  }, [subProgress.currentDifficulty])

  const currentProblem = problems[currentIndex]

  const handleAnswer = (answer: string) => {
    if (showFeedback) return

    setSelectedAnswer(answer)
    const correct = answer === currentProblem.correctAnswer
    setIsCorrect(correct)
    setShowFeedback(true)

    recordAnswer("english", correct)
    if (correct) {
      addXP("english", currentProblem.xpReward)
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
      const allProblems = getProblemsForSubject("english", subProgress.currentDifficulty) as EnglishProblem[]
      const shuffled = [...allProblems].sort(() => Math.random() - 0.5)
      setProblems(shuffled)
      setCurrentIndex(0)
    }
  }

  if (!currentProblem) {
    return (
      <GameLayout
        subject="english"
        title={config.name}
        subtitle={config.description}
        gradient="from-green-100 via-emerald-100 to-teal-100"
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
      subject="english"
      title={config.name}
      subtitle={config.description}
      gradient="from-green-100 via-emerald-100 to-teal-100"
    >
      {/* Progress Info */}
      <Card className="mb-6 border-4 border-green-300 bg-white">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                <span className="font-bold text-gray-700">{subProgress.xp} XP</span>
              </div>
              <div className="h-6 w-px bg-gray-300" />
              <div className="text-sm">
                <span className="text-gray-600">문제:</span>{" "}
                <span className="font-bold text-green-600">
                  {currentIndex + 1} / {problems.length}
                </span>
              </div>
              
              <div className="text-sm">
                {" "}
                
              </div>
            </div>
            
          </div>
        </CardContent>
      </Card>

      {/* Question Card */}
      <Card className="mb-6 border-4 border-green-400 bg-gradient-to-br from-white to-green-50">
        <CardContent className="p-8">
          <div className="text-center">
            
            <h2 className="text-3xl font-bold text-gray-800 mb-2 leading-relaxed">{currentProblem.question}</h2>
          </div>
        </CardContent>
      </Card>

      {/* Answer Options */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {currentProblem.options.map((option, index) => {
          const isSelected = selectedAnswer === option
          const isCorrectAnswer = option === currentProblem.correctAnswer
          const showCorrect = showFeedback && isCorrectAnswer
          const showWrong = showFeedback && isSelected && !isCorrect

          return (
            <Button
              key={index}
              onClick={() => handleAnswer(option)}
              disabled={showFeedback}
              className={`h-24 text-2xl font-bold border-4 transition-all ${
                showCorrect
                  ? "bg-green-500 border-green-600 text-white hover:bg-green-500"
                  : showWrong
                    ? "bg-red-500 border-red-600 text-white hover:bg-red-500"
                    : isSelected
                      ? "bg-green-400 border-green-500 text-white"
                      : "bg-white border-green-300 text-gray-800 hover:bg-green-100 hover:border-green-400"
              }`}
            >
              <span className="flex items-center gap-3">
                {option}
                {showCorrect && <CheckCircle2 className="h-8 w-8" />}
                {showWrong && <XCircle className="h-8 w-8" />}
              </span>
            </Button>
          )
        })}
      </div>

      {/* Feedback */}
      {showFeedback && (
        <Card
          className={`border-4 mb-6 ${isCorrect ? "border-green-400 bg-green-50" : "border-orange-400 bg-orange-50"}`}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {isCorrect ? (
                  <>
                    <div className="flex items-center justify-center w-12 h-12 bg-green-500 rounded-full">
                      <CheckCircle2 className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-700">정답이에요!</p>
                      <p className="text-green-600">+{currentProblem.xpReward} XP</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-center w-12 h-12 bg-orange-500 rounded-full">
                      <XCircle className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-orange-700">아쉬워요!</p>
                      <p className="text-orange-600">정답: {currentProblem.correctAnswer}</p>
                    </div>
                  </>
                )}
              </div>
              <Button
                onClick={handleNext}
                size="lg"
                className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white font-bold border-0 h-12"
              >
                다음 문제 <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </GameLayout>
  )
}
