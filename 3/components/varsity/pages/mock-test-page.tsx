"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import {
  ChevronRight, Clock, AlertTriangle, CheckCircle2,
  XCircle, MinusCircle, RotateCcw, BookmarkPlus, ArrowLeft
} from "lucide-react"

const subjects = [
  "Bangla", "English", "Mathematics", "Physics", "Chemistry",
  "Accounting", "Management", "Finance & Banking", "Economics", "ICT"
]

type Question = {
  id: number
  question: string
  options: string[]
  correct: number
  topic: string
}

const generateQuestions = (subject: string): Question[] => {
  const questionSets: Record<string, Question[]> = {
    Bangla: [
      { id: 1, question: "'সোনালি কাবিন' কাব্যগ্রন্থটি কার লেখা?", options: ["আল মাহমুদ", "শামসুর রাহমান", "জীবনানন্দ দাশ", "কাজী নজরুল ইসলাম"], correct: 0, topic: "সাহিত্য" },
      { id: 2, question: "'কবর' নাটকটি কে লিখেছেন?", options: ["নূরুল মোমেন", "সৈয়দ ওয়ালীউল্লাহ", "সেলিম আল দীন", "মুনীর চৌধুরী"], correct: 3, topic: "নাটক" },
      { id: 3, question: "বাংলা ভাষার আদি নিদর্শন কোনটি?", options: ["চর্যাপদ", "শ্রীকৃষ্ণকীর্তন", "মঙ্গলকাব্য", "রামায়ণ"], correct: 0, topic: "ভাষা" },
      { id: 4, question: "'পথের পাঁচালী' উপন্যাসটি কার লেখা?", options: ["বিভূতিভূষণ বন্দ্যোপাধ্যায়", "শরৎচন্দ্র চট্টোপাধ্যায়", "বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "মানিক বন্দ্যোপাধ্যায়"], correct: 0, topic: "উপন্যাস" },
      { id: 5, question: "কোনটি তৎসম শব্দ?", options: ["চন্দ্র", "চাঁদ", "হাত", "মাথা"], correct: 0, topic: "ব্যাকরণ" },
    ],
    English: [
      { id: 1, question: "Choose the correct passive form: 'She writes a letter.'", options: ["A letter is written by her.", "A letter was written by her.", "A letter has been written.", "A letter is being written."], correct: 0, topic: "Voice" },
      { id: 2, question: "The synonym of 'Benevolent' is:", options: ["Kind", "Cruel", "Angry", "Lazy"], correct: 0, topic: "Vocabulary" },
      { id: 3, question: "Which one is a compound sentence?", options: ["He came and I left.", "When he came, I left.", "He came before I left.", "Having come, he sat."], correct: 0, topic: "Sentence" },
      { id: 4, question: "'To beat around the bush' means:", options: ["To avoid the main topic", "To hit something", "To be direct", "To garden"], correct: 0, topic: "Idioms" },
      { id: 5, question: "Choose the correct spelling:", options: ["Accommodate", "Accomodate", "Acomodate", "Acommodate"], correct: 0, topic: "Spelling" },
    ],
  }

  const defaultQuestions: Question[] = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    question: `${subject} Question ${i + 1}: Which of the following is correct regarding topic ${Math.floor(i / 5) + 1}?`,
    options: [`Option A for Q${i + 1}`, `Option B for Q${i + 1}`, `Option C for Q${i + 1}`, `Option D for Q${i + 1}`],
    correct: Math.floor(Math.random() * 4),
    topic: `Topic ${Math.floor(i / 5) + 1}`,
  }))

  const existing = questionSets[subject] || []
  const needed = 25 - existing.length
  return [...existing, ...defaultQuestions.slice(0, needed).map((q, i) => ({ ...q, id: existing.length + i + 1 }))]
}

type ExamState = "setup" | "exam" | "result"

export function MockTestPage() {
  const [examState, setExamState] = useState<ExamState>("setup")
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [currentQ, setCurrentQ] = useState(0)
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const startExam = useCallback(() => {
    if (!selectedSubject) return
    const qs = generateQuestions(selectedSubject)
    setQuestions(qs)
    setAnswers({})
    setCurrentQ(0)
    setTimeLeft(25 * 60)
    setExamState("exam")
  }, [selectedSubject])

  useEffect(() => {
    if (examState !== "exam") return
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!)
          setExamState("result")
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [examState])

  const submitExam = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    setExamState("result")
  }, [])

  const selectAnswer = useCallback((qIndex: number, optIndex: number) => {
    setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }))
  }, [])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
  }

  // Calculate results
  const calculateResults = () => {
    let correct = 0, wrong = 0, unanswered = 0
    questions.forEach((q, i) => {
      if (answers[i] === undefined) { unanswered++ }
      else if (answers[i] === q.correct) { correct++ }
      else { wrong++ }
    })
    const negativeMarks = wrong * 0.25
    const totalMarks = correct - negativeMarks
    return { correct, wrong, unanswered, negativeMarks, totalMarks }
  }

  // SETUP SCREEN
  if (examState === "setup") {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-xl font-bold text-foreground">Start a Mock Test</h2>
          <p className="mt-1 text-sm text-muted-foreground">Choose a subject and begin your practice exam</p>
        </div>

        {/* Exam Rules Card */}
        <div className="rounded-xl border border-glass-border bg-glass p-5 backdrop-blur-sm">
          <h3 className="mb-3 font-semibold text-foreground">Exam Rules</h3>
          <div className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> 25 MCQ Questions</div>
            <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> 25 Minutes Duration</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> +1 mark per correct answer</div>
            <div className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-warning" /> -0.25 per wrong answer</div>
          </div>
        </div>

        {/* Subject Selection */}
        <div>
          <h3 className="mb-3 font-semibold text-foreground">Select Subject</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {subjects.map((subject) => (
              <button
                key={subject}
                onClick={() => setSelectedSubject(subject)}
                className={`rounded-xl border p-4 text-center text-sm font-medium transition-all ${
                  selectedSubject === subject
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-glass-border bg-glass text-foreground backdrop-blur-sm hover:border-primary/30 hover:bg-glass-strong"
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={startExam}
          disabled={!selectedSubject}
          className="flex items-center justify-center gap-2 self-start rounded-xl bg-primary px-8 py-3 font-semibold text-primary-foreground transition-all hover:opacity-90 disabled:opacity-40"
        >
          Start Exam
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    )
  }

  // EXAM SCREEN
  if (examState === "exam") {
    const question = questions[currentQ]
    return (
      <div className="flex flex-col gap-4">
        {/* Timer & Progress Bar */}
        <div className="flex flex-col gap-3 rounded-xl border border-glass-border bg-glass p-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-bold ${timeLeft < 120 ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}>
              <Clock className="h-4 w-4" />
              {formatTime(timeLeft)}
            </div>
            <span className="text-sm text-muted-foreground">
              Question {currentQ + 1} of {questions.length}
            </span>
          </div>
          <button
            onClick={submitExam}
            className="rounded-lg bg-destructive px-4 py-2 text-sm font-semibold text-destructive-foreground transition-all hover:opacity-90"
          >
            Submit Exam
          </button>
        </div>

        {/* Progress */}
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="rounded-xl border border-glass-border bg-glass p-6 backdrop-blur-sm">
          <div className="mb-1 text-xs font-medium text-primary">{question.topic}</div>
          <h3 className="mb-6 text-lg font-semibold leading-relaxed text-foreground">
            {currentQ + 1}. {question.question}
          </h3>
          <div className="flex flex-col gap-3">
            {question.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => selectAnswer(currentQ, i)}
                className={`flex items-center gap-3 rounded-lg border p-4 text-left text-sm transition-all ${
                  answers[currentQ] === i
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-glass-border bg-glass text-foreground hover:border-primary/30"
                }`}
              >
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                  answers[currentQ] === i
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground"
                }`}>
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Question Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
            disabled={currentQ === 0}
            className="rounded-lg border border-glass-border bg-glass px-4 py-2 text-sm font-medium text-foreground transition-all hover:bg-glass-strong disabled:opacity-40"
          >
            Previous
          </button>
          <button
            onClick={() => setCurrentQ(Math.min(questions.length - 1, currentQ + 1))}
            disabled={currentQ === questions.length - 1}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 disabled:opacity-40"
          >
            Next
          </button>
        </div>

        {/* Question Map */}
        <div className="rounded-xl border border-glass-border bg-glass p-4 backdrop-blur-sm">
          <h4 className="mb-3 text-sm font-semibold text-foreground">Question Map</h4>
          <div className="flex flex-wrap gap-2">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentQ(i)}
                className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition-all ${
                  i === currentQ
                    ? "bg-primary text-primary-foreground"
                    : answers[i] !== undefined
                      ? "bg-success/20 text-success"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // RESULT SCREEN
  const results = calculateResults()
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Exam Results</h2>
          <p className="text-sm text-muted-foreground">{selectedSubject} - Mock Test</p>
        </div>
        <button
          onClick={() => setExamState("setup")}
          className="flex items-center gap-2 rounded-lg border border-glass-border bg-glass px-4 py-2 text-sm font-medium text-foreground transition-all hover:bg-glass-strong"
        >
          <RotateCcw className="h-4 w-4" />
          New Test
        </button>
      </div>

      {/* Score Card */}
      <div className="rounded-2xl border border-glass-border bg-glass p-6 text-center backdrop-blur-sm">
        <div className="text-6xl font-extrabold text-primary">{results.totalMarks.toFixed(2)}</div>
        <div className="mt-1 text-muted-foreground">out of 25</div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-2 rounded-lg bg-success/10 px-3 py-1.5 text-sm font-medium text-success">
            <CheckCircle2 className="h-4 w-4" />
            {results.correct} Correct
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-1.5 text-sm font-medium text-destructive">
            <XCircle className="h-4 w-4" />
            {results.wrong} Wrong
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-1.5 text-sm font-medium text-muted-foreground">
            <MinusCircle className="h-4 w-4" />
            {results.unanswered} Skipped
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-warning/10 px-3 py-1.5 text-sm font-medium text-warning">
            <AlertTriangle className="h-4 w-4" />
            -{results.negativeMarks.toFixed(2)} Negative
          </div>
        </div>
      </div>

      {/* Answer Review */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">Answer Review</h3>
        <div className="flex flex-col gap-3">
          {questions.map((q, i) => {
            const userAnswer = answers[i]
            const isCorrect = userAnswer === q.correct
            const isUnanswered = userAnswer === undefined
            return (
              <div
                key={i}
                className={`rounded-xl border p-4 ${
                  isUnanswered
                    ? "border-glass-border bg-glass"
                    : isCorrect
                      ? "border-success/30 bg-success/5"
                      : "border-destructive/30 bg-destructive/5"
                }`}
              >
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div className="text-sm font-medium text-foreground">
                    {i + 1}. {q.question}
                  </div>
                  <button className="shrink-0 text-muted-foreground transition-colors hover:text-primary">
                    <BookmarkPlus className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex flex-col gap-1.5">
                  {q.options.map((opt, j) => (
                    <div
                      key={j}
                      className={`rounded-lg px-3 py-1.5 text-xs ${
                        j === q.correct
                          ? "bg-success/10 font-medium text-success"
                          : userAnswer === j && !isCorrect
                            ? "bg-destructive/10 font-medium text-destructive line-through"
                            : "text-muted-foreground"
                      }`}
                    >
                      {String.fromCharCode(65 + j)}. {opt}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
