export type Subject = "korean" | "math" | "english"
export type Difficulty = "easy" | "medium" | "hard"

export interface GameProgress {
  totalXP: number
  level: number
  subjectProgress: {
    korean: SubjectProgress
    math: SubjectProgress
    english: SubjectProgress
  }
}

export interface SubjectProgress {
  xp: number
  problemsSolved: number
  accuracy: number
  currentDifficulty: Difficulty
}

export interface Problem {
  id: string
  type: string
  difficulty: Difficulty
  question: string
  options: string[]
  correctAnswer: string
  xpReward: number
}

export interface KoreanProblem extends Problem {
  type: "word-match" | "sentence-complete" | "reading"
  syllables?: string[]
  level?: number // Added level property for organizing problems by difficulty stages
}

export interface MathProblem extends Problem {
  type: "addition" | "subtraction" | "counting" | "comparison"
  visualization?: string
  isEmoji?: boolean // Added isEmoji flag to distinguish emoji vs text problems
}

export interface EnglishProblem extends Problem {
  type: "vocabulary" | "phonics" | "sentence" | "emoji-word" | "word-translation"
  audio?: string
  emoji?: string // Added emoji property for emoji-based questions
  displayType?: "emoji" | "text" // Added displayType to distinguish question format
}
