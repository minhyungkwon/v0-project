"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { GameProgress, Subject, Difficulty } from "./types"

interface GameStore {
  progress: GameProgress
  addXP: (subject: Subject, xp: number) => void
  recordAnswer: (subject: Subject, correct: boolean) => void
  resetProgress: () => void
  getLevel: () => number
  getLevelProgress: () => number
}

const initialProgress: GameProgress = {
  totalXP: 0,
  level: 1,
  subjectProgress: {
    korean: {
      xp: 0,
      problemsSolved: 0,
      accuracy: 0,
      currentDifficulty: "easy",
    },
    math: {
      xp: 0,
      problemsSolved: 0,
      accuracy: 0,
      currentDifficulty: "easy",
    },
    english: {
      xp: 0,
      problemsSolved: 0,
      accuracy: 0,
      currentDifficulty: "easy",
    },
  },
}

const XP_PER_LEVEL = 100

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      progress: initialProgress,

      addXP: (subject: Subject, xp: number) => {
        set((state) => {
          const newTotalXP = state.progress.totalXP + xp
          const newLevel = Math.floor(newTotalXP / XP_PER_LEVEL) + 1
          const newSubjectXP = state.progress.subjectProgress[subject].xp + xp

          return {
            progress: {
              ...state.progress,
              totalXP: newTotalXP,
              level: newLevel,
              subjectProgress: {
                ...state.progress.subjectProgress,
                [subject]: {
                  ...state.progress.subjectProgress[subject],
                  xp: newSubjectXP,
                },
              },
            },
          }
        })
      },

      recordAnswer: (subject: Subject, correct: boolean) => {
        set((state) => {
          const subProgress = state.progress.subjectProgress[subject]
          const newProblemsSolved = subProgress.problemsSolved + 1
          const correctCount = Math.round((subProgress.accuracy * subProgress.problemsSolved) / 100) + (correct ? 1 : 0)
          const newAccuracy = Math.round((correctCount / newProblemsSolved) * 100)

          // Adjust difficulty based on accuracy
          let newDifficulty: Difficulty = subProgress.currentDifficulty
          if (newProblemsSolved >= 5) {
            if (newAccuracy >= 80 && subProgress.currentDifficulty === "easy") {
              newDifficulty = "medium"
            } else if (newAccuracy >= 80 && subProgress.currentDifficulty === "medium") {
              newDifficulty = "hard"
            } else if (newAccuracy < 50 && subProgress.currentDifficulty === "hard") {
              newDifficulty = "medium"
            } else if (newAccuracy < 50 && subProgress.currentDifficulty === "medium") {
              newDifficulty = "easy"
            }
          }

          return {
            progress: {
              ...state.progress,
              subjectProgress: {
                ...state.progress.subjectProgress,
                [subject]: {
                  ...subProgress,
                  problemsSolved: newProblemsSolved,
                  accuracy: newAccuracy,
                  currentDifficulty: newDifficulty,
                },
              },
            },
          }
        })
      },

      resetProgress: () => set({ progress: initialProgress }),

      getLevel: () => {
        return get().progress.level
      },

      getLevelProgress: () => {
        const totalXP = get().progress.totalXP
        const currentLevelXP = totalXP % XP_PER_LEVEL
        return (currentLevelXP / XP_PER_LEVEL) * 100
      },
    }),
    {
      name: "kids-learning-game",
    },
  ),
)
