"use client"

import { useGameStore } from "@/lib/game-store"
import { subjectConfig } from "@/lib/subject-config"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { Trophy, Star, Target, TrendingUp, ArrowLeft, RotateCcw } from "lucide-react"
import { useState } from "react"

export default function ProgressPage() {
  const { progress, getLevel, getLevelProgress, resetProgress } = useGameStore()
  const level = getLevel()
  const levelProgress = getLevelProgress()
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  const totalProblems =
    progress.subjectProgress.korean.problemsSolved +
    progress.subjectProgress.math.problemsSolved +
    progress.subjectProgress.english.problemsSolved

  const avgAccuracy = totalProblems
    ? Math.round(
        (progress.subjectProgress.korean.accuracy * progress.subjectProgress.korean.problemsSolved +
          progress.subjectProgress.math.accuracy * progress.subjectProgress.math.problemsSolved +
          progress.subjectProgress.english.accuracy * progress.subjectProgress.english.problemsSolved) /
          totalProblems,
      )
    : 0

  const handleReset = () => {
    resetProgress()
    setShowResetConfirm(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-yellow-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b-4 border-purple-400">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/">
              <Button variant="outline" size="icon" className="h-9 w-9 sm:h-10 sm:w-10 border-2 bg-transparent">
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-purple-600">나의 학습 기록</h1>
              <p className="text-xs sm:text-sm text-gray-600">얼마나 잘했는지 확인해요</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Level & XP Overview */}
        <Card className="mb-4 sm:mb-6 border-4 border-purple-300 bg-gradient-to-br from-white to-purple-50">
          <CardContent className="p-6 sm:p-8">
            <div className="text-center mb-4 sm:mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full mb-3 sm:mb-4 border-4 border-yellow-300">
                <Trophy className="h-10 w-10 sm:h-12 sm:w-12 text-white" />
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-purple-600 mb-2">레벨 {level}</h2>
              <p className="text-lg sm:text-xl text-gray-600">총 {progress.totalXP} XP</p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                <span className="text-gray-600 font-medium">다음 레벨까지</span>
                <span className="text-purple-600 font-bold">{Math.round(levelProgress)}%</span>
              </div>
              <Progress value={levelProgress} className="h-3 sm:h-4 bg-white" />
            </div>
          </CardContent>
        </Card>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <Card className="border-4 border-blue-300 bg-blue-50">
            <CardContent className="p-4 sm:p-6 text-center">
              <Target className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600 mx-auto mb-2 sm:mb-3" />
              <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-1">{totalProblems}</div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium">푼 문제</div>
            </CardContent>
          </Card>

          <Card className="border-4 border-green-300 bg-green-50">
            <CardContent className="p-4 sm:p-6 text-center">
              <TrendingUp className="h-8 w-8 sm:h-10 sm:w-10 text-green-600 mx-auto mb-2 sm:mb-3" />
              <div className="text-3xl sm:text-4xl font-bold text-green-600 mb-1">{avgAccuracy}%</div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium">평균 정확도</div>
            </CardContent>
          </Card>

          <Card className="border-4 border-yellow-300 bg-yellow-50">
            <CardContent className="p-4 sm:p-6 text-center">
              <Star className="h-8 w-8 sm:h-10 sm:w-10 text-yellow-600 mx-auto mb-2 sm:mb-3" />
              <div className="text-3xl sm:text-4xl font-bold text-yellow-600 mb-1">{progress.totalXP}</div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium">총 경험치</div>
            </CardContent>
          </Card>
        </div>

        {/* Subject Progress */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
          {(["korean", "math", "english"] as const).map((subject) => {
            const config = subjectConfig[subject]
            const subProgress = progress.subjectProgress[subject]

            return (
              <Card key={subject} className={`border-4 ${config.lightBg} border-gray-200`}>
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 sm:gap-3">
                    <div className={`text-3xl sm:text-4xl`}>{config.icon}</div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-gray-800">{config.name}</div>
                      <div className="text-xs sm:text-sm text-gray-600 font-normal">{config.description}</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 sm:space-y-3 p-4 sm:p-6 pt-0">
                  <div className="bg-white rounded-lg p-2 sm:p-3 border-2 border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-medium text-gray-700">경험치</span>
                      <span className={`text-base sm:text-lg font-bold ${config.textColor}`}>{subProgress.xp} XP</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-2 sm:p-3 border-2 border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-medium text-gray-700">푼 문제</span>
                      <span className={`text-base sm:text-lg font-bold ${config.textColor}`}>
                        {subProgress.problemsSolved}개
                      </span>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-2 sm:p-3 border-2 border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-medium text-gray-700">정확도</span>
                      <span className={`text-base sm:text-lg font-bold ${config.textColor}`}>
                        {subProgress.accuracy}%
                      </span>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-2 sm:p-3 border-2 border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-medium text-gray-700">난이도</span>
                      <span className={`text-xs sm:text-sm font-bold ${config.textColor} uppercase`}>
                        {subProgress.currentDifficulty === "easy" && "쉬움"}
                        {subProgress.currentDifficulty === "medium" && "보통"}
                        {subProgress.currentDifficulty === "hard" && "어려움"}
                      </span>
                    </div>
                  </div>

                  <Link href={`/${subject}`}>
                    <Button
                      className={`w-full bg-gradient-to-r ${config.color} text-white font-bold border-0 h-10 sm:h-12 text-sm sm:text-base`}
                    >
                      계속 공부하기
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Reset Progress */}
        <Card className="border-4 border-gray-300 bg-gray-50">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1">진행 상황 초기화</h3>
                <p className="text-xs sm:text-sm text-gray-600">모든 학습 기록이 삭제됩니다 (부모님용)</p>
              </div>
              {!showResetConfirm ? (
                <Button
                  variant="outline"
                  onClick={() => setShowResetConfirm(true)}
                  className="border-2 border-gray-400 hover:bg-gray-100 text-sm sm:text-base"
                >
                  <RotateCcw className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                  초기화
                </Button>
              ) : (
                <div className="flex gap-2 w-full sm:w-auto">
                  <Button
                    variant="outline"
                    onClick={() => setShowResetConfirm(false)}
                    className="border-2 flex-1 sm:flex-none text-sm sm:text-base"
                  >
                    취소
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleReset}
                    className="bg-red-500 hover:bg-red-600 flex-1 sm:flex-none text-sm sm:text-base"
                  >
                    확인
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
