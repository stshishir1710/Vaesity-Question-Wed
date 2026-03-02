"use client"

import { useState } from "react"
import { BookOpen, ChevronRight, ArrowLeft, Search } from "lucide-react"

const universities = [
  { name: "Dhaka University", short: "DU", units: ["A Unit", "B Unit", "C Unit", "D Unit", "Cha Unit"], years: [2018, 2019, 2020, 2021, 2022, 2023, 2024] },
  { name: "Rajshahi University", short: "RU", units: ["A Unit", "B Unit", "C Unit", "D Unit", "E Unit"], years: [2018, 2019, 2020, 2021, 2022, 2023, 2024] },
  { name: "Chittagong University", short: "CU", units: ["A Unit", "B Unit", "C Unit", "D Unit"], years: [2018, 2019, 2020, 2021, 2022, 2023] },
  { name: "Jahangirnagar University", short: "JnU", units: ["A Unit", "B Unit", "C Unit", "D1 Unit", "D2 Unit"], years: [2018, 2019, 2020, 2021, 2022, 2023] },
  { name: "Jagannath University", short: "JNU", units: ["A Unit", "B Unit", "C Unit"], years: [2019, 2020, 2021, 2022, 2023] },
  { name: "Hajee Danesh Uni. (HSTU)", short: "HSTU", units: ["A Unit", "B Unit"], years: [2020, 2021, 2022, 2023] },
  { name: "Comilla University", short: "CoU", units: ["A Unit", "B Unit", "C Unit"], years: [2020, 2021, 2022, 2023] },
  { name: "GST Admission", short: "GST", units: ["Science", "Commerce", "Arts"], years: [2020, 2021, 2022, 2023, 2024] },
]

type View = "universities" | "units" | "years" | "questions"

export function QuestionBankPage() {
  const [view, setView] = useState<View>("universities")
  const [selectedUni, setSelectedUni] = useState<typeof universities[0] | null>(null)
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null)
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [search, setSearch] = useState("")

  const goBack = () => {
    if (view === "questions") setView("years")
    else if (view === "years") setView("units")
    else if (view === "units") setView("universities")
  }

  const filteredUnis = universities.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.short.toLowerCase().includes(search.toLowerCase())
  )

  // Mock questions for display
  const sampleQuestions = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    question: `Question ${i + 1} from ${selectedUni?.short || "DU"} ${selectedUnit || "C Unit"} ${selectedYear || 2023}`,
    options: ["Option A", "Option B", "Option C", "Option D"],
    answer: Math.floor(Math.random() * 4),
  }))

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        {view !== "universities" && (
          <button
            onClick={goBack}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-glass-border bg-glass text-foreground transition-all hover:bg-glass-strong"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
        )}
        <div>
          <h2 className="text-xl font-bold text-foreground">Question Bank</h2>
          <p className="text-sm text-muted-foreground">
            {view === "universities" && "Select a university to browse past questions"}
            {view === "units" && `${selectedUni?.name} - Select Unit`}
            {view === "years" && `${selectedUni?.short} ${selectedUnit} - Select Year`}
            {view === "questions" && `${selectedUni?.short} ${selectedUnit} ${selectedYear}`}
          </p>
        </div>
      </div>

      {/* Search */}
      {view === "universities" && (
        <div className="relative">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search universities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-glass-border bg-glass py-2.5 pr-4 pl-10 text-sm text-foreground placeholder:text-muted-foreground backdrop-blur-sm transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </div>
      )}

      {/* Universities */}
      {view === "universities" && (
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredUnis.map((uni) => (
            <button
              key={uni.short}
              onClick={() => { setSelectedUni(uni); setView("units") }}
              className="group flex items-center gap-4 rounded-xl border border-glass-border bg-glass p-5 text-left backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:bg-glass-strong"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-bold text-primary transition-transform group-hover:scale-110">
                {uni.short}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground">{uni.name}</h4>
                <p className="text-xs text-muted-foreground">{uni.units.length} Units | {uni.years.length} Years</p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </button>
          ))}
        </div>
      )}

      {/* Units */}
      {view === "units" && selectedUni && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {selectedUni.units.map((unit) => (
            <button
              key={unit}
              onClick={() => { setSelectedUnit(unit); setView("years") }}
              className="flex items-center justify-between rounded-xl border border-glass-border bg-glass p-5 backdrop-blur-sm transition-all hover:border-primary/30 hover:bg-glass-strong"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">{unit}</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </button>
          ))}
        </div>
      )}

      {/* Years */}
      {view === "years" && selectedUni && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {selectedUni.years.map((year) => (
            <button
              key={year}
              onClick={() => { setSelectedYear(year); setView("questions") }}
              className="rounded-xl border border-glass-border bg-glass p-4 text-center font-semibold text-foreground backdrop-blur-sm transition-all hover:border-primary/30 hover:bg-glass-strong"
            >
              {year}
            </button>
          ))}
        </div>
      )}

      {/* Questions */}
      {view === "questions" && (
        <div className="flex flex-col gap-3">
          {sampleQuestions.map((q) => (
            <div key={q.id} className="rounded-xl border border-glass-border bg-glass p-5 backdrop-blur-sm">
              <h4 className="mb-3 text-sm font-medium text-foreground">{q.id}. {q.question}</h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, j) => (
                  <div
                    key={j}
                    className={`rounded-lg border px-3 py-2 text-xs ${
                      j === q.answer
                        ? "border-success/30 bg-success/10 font-medium text-success"
                        : "border-glass-border text-muted-foreground"
                    }`}
                  >
                    {String.fromCharCode(65 + j)}. {opt}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
