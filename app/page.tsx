"use client"

import { useGameStore } from "@/lib/game-store"
import { subjectConfig } from "@/lib/subject-config"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { Trophy, Star, Zap, BarChart } from "lucide-react"

export default function HomePage() {
  const { progress, getLevel, getLevelProgress } = useGameStore()
  const level = getLevel()
  const levelProgress = getLevelProgress()

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100 my-0 py-0 font-sans">
      {/* Header with Progress */}
      <header className="bg-white/80 backdrop-blur-sm border-b-4 border-yellow-400 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-600">
                &quot; 이안이 놀이터 &quot;
              </h1>
              <p className="text-xs sm:text-sm text-gray-600">함께 배워요</p>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <Link href="/progress">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 sm:h-12 sm:w-12 border-2 border-purple-300 hover:bg-purple-100 bg-transparent"
                >
                  <BarChart className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
                </Button>
              </Link>
              <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-200 to-yellow-300 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border-2 border-yellow-400">
                <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-700" />
                <span className="font-bold text-sm sm:text-base text-yellow-800">레벨 {level}</span>
              </div>
              <div className="flex items-center gap-2 bg-gradient-to-r from-purple-200 to-purple-300 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border-2 border-purple-400">
                <Star className="h-4 w-4 sm:h-5 sm:w-5 text-purple-700" />
                <span className="font-bold text-sm sm:text-base text-purple-800">{progress.totalXP} XP</span>
              </div>
            </div>
          </div>
          {/* Level Progress Bar */}
          <div className="mt-3 sm:mt-4">
            <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
              <span className="text-gray-600 font-medium">다음 레벨까지</span>
              <span className="text-purple-600 font-bold">{Math.round(levelProgress)}%</span>
            </div>
            <Progress value={levelProgress} className="h-2 sm:h-3 bg-white" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl font-extrabold font-mono px-4 sm:px-6 lg:px-8 mx-auto my-0 py-0">
        {/* Welcome Message */}
        <div className="text-center mb-12"></div>

        {/* Subject Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {(["korean", "math", "english"] as const).map((subject) => {
            const config = subjectConfig[subject]
            const subProgress = progress.subjectProgress[subject]

            return (
              <Link key={subject} href={`/${subject}`}>
                <Card className="group hover:scale-105 transition-transform duration-200 cursor-pointer border-4 border-gray-200 hover:border-gray-300 bg-white shadow-lg hover:shadow-xl">
                  <CardContent className="p-4 sm:p-6">
                    {/* Icon and Title */}
                    <div className={`bg-gradient-to-br ${config.color} rounded-2xl p-4 sm:p-6 mb-4 text-center`}>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white">{config.name}</h3>
                      <p className="text-white/90 text-xs sm:text-sm mt-1">{config.description}</p>
                    </div>

                    {/* Stats */}
                    <div className="space-y-2 sm:space-y-3">
                      <div className={`${config.lightBg} rounded-lg p-2 sm:p-3`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs sm:text-sm font-medium text-gray-700">경험치</span>
                          <span className={`text-xs sm:text-sm font-bold ${config.textColor}`}>
                            {subProgress.xp} XP
                          </span>
                        </div>
                      </div>

                      <div className={`${config.lightBg} rounded-lg p-2 sm:p-3`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs sm:text-sm font-medium text-gray-700">푼 문제</span>
                          <span className={`text-xs sm:text-sm font-bold ${config.textColor}`}>
                            {subProgress.problemsSolved}개
                          </span>
                        </div>
                      </div>

                      <div className={`${config.lightBg} rounded-lg p-2 sm:p-3`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs sm:text-sm font-medium text-gray-700">정확도</span>
                          <span className={`text-xs sm:text-sm font-bold ${config.textColor}`}>
                            {subProgress.accuracy}%
                          </span>
                        </div>
                      </div>

                      <div className={`${config.lightBg} rounded-lg p-2 sm:p-3`}>
                        <div className="flex items-center justify-between">
                          <span className="text-xs sm:text-sm font-medium text-gray-700">난이도</span>
                          <span className={`text-xs sm:text-sm font-bold ${config.textColor} uppercase`}>
                            {subProgress.currentDifficulty === "easy" && "쉬움"}
                            {subProgress.currentDifficulty === "medium" && "보통"}
                            {subProgress.currentDifficulty === "hard" && "어려움"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Start Button */}
                    <Button
                      className={`w-full mt-3 sm:mt-4 h-10 sm:h-12 text-base sm:text-lg font-bold bg-gradient-to-r ${config.color} hover:opacity-90 text-white border-0 shadow-md`}
                    >
                      시작하기 <Zap className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        {/* Quick Stats */}
      </main>
    </div>
  )
}
