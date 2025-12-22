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
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-purple-600">&quot; 재미있게 공부하는 학습 놀이터 &quot;              </h1>
              <p className="text-sm text-gray-600">함께 배워요</p>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/progress">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-12 w-12 border-2 border-purple-300 hover:bg-purple-100 bg-transparent"
                >
                  <BarChart className="h-6 w-6 text-purple-600" />
                </Button>
              </Link>
              <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-200 to-yellow-300 px-4 py-2 rounded-full border-2 border-yellow-400">
                <Trophy className="h-5 w-5 text-yellow-700" />
                <span className="font-bold text-yellow-800">레벨 {level}</span>
              </div>
              <div className="flex items-center gap-2 bg-gradient-to-r from-purple-200 to-purple-300 px-4 py-2 rounded-full border-2 border-purple-400">
                <Star className="h-5 w-5 text-purple-700" />
                <span className="font-bold text-purple-800">{progress.totalXP} XP</span>
              </div>
            </div>
          </div>
          {/* Level Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-gray-600 font-medium">다음 레벨까지</span>
              <span className="text-purple-600 font-bold">{Math.round(levelProgress)}%</span>
            </div>
            <Progress value={levelProgress} className="h-3 bg-white" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl font-extrabold font-mono px-4 mx-auto my-0 py-0">
        {/* Welcome Message */}
        <div className="text-center mb-12">
          
          
        </div>

        {/* Subject Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {(["korean", "math", "english"] as const).map((subject) => {
            const config = subjectConfig[subject]
            const subProgress = progress.subjectProgress[subject]

            return (
              <Link key={subject} href={`/${subject}`}>
                <Card className="group hover:scale-105 transition-transform duration-200 cursor-pointer border-4 border-gray-200 hover:border-gray-300 bg-white shadow-lg hover:shadow-xl">
                  <CardContent className="p-6">
                    {/* Icon and Title */}
                    <div className={`bg-gradient-to-br ${config.color} rounded-2xl p-6 mb-4 text-center`}>
                      
                      <h3 className="text-3xl font-bold text-white">{config.name}</h3>
                      <p className="text-white/90 text-sm mt-1">{config.description}</p>
                    </div>

                    {/* Stats */}
                    <div className="space-y-3">
                      <div className={`${config.lightBg} rounded-lg p-3`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">경험치</span>
                          <span className={`text-sm font-bold ${config.textColor}`}>{subProgress.xp} XP</span>
                        </div>
                      </div>

                      <div className={`${config.lightBg} rounded-lg p-3`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">푼 문제</span>
                          <span className={`text-sm font-bold ${config.textColor}`}>
                            {subProgress.problemsSolved}개
                          </span>
                        </div>
                      </div>

                      <div className={`${config.lightBg} rounded-lg p-3`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">정확도</span>
                          <span className={`text-sm font-bold ${config.textColor}`}>{subProgress.accuracy}%</span>
                        </div>
                      </div>

                      <div className={`${config.lightBg} rounded-lg p-3`}>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-700">난이도</span>
                          <span className={`text-sm font-bold ${config.textColor} uppercase`}>
                            {subProgress.currentDifficulty === "easy" && "쉬움"}
                            {subProgress.currentDifficulty === "medium" && "보통"}
                            {subProgress.currentDifficulty === "hard" && "어려움"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Start Button */}
                    <Button
                      className={`w-full mt-4 h-12 text-lg font-bold bg-gradient-to-r ${config.color} hover:opacity-90 text-white border-0 shadow-md`}
                    >
                      시작하기 <Zap className="ml-2 h-5 w-5" />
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
