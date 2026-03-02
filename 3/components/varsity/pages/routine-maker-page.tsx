"use client"

import { useState, useCallback } from "react"
import { Palette, Type, Sparkles, RotateCcw } from "lucide-react"

const days = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
const hours = ["6 AM", "7 AM", "8 AM", "9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM", "4 PM", "5 PM", "6 PM", "7 PM", "8 PM", "9 PM", "10 PM", "11 PM"]

const colors = [
  { name: "Blue", value: "bg-sky-500/20 text-sky-700 dark:text-sky-300", border: "border-sky-500/30" },
  { name: "Green", value: "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300", border: "border-emerald-500/30" },
  { name: "Purple", value: "bg-violet-500/20 text-violet-700 dark:text-violet-300", border: "border-violet-500/30" },
  { name: "Orange", value: "bg-orange-500/20 text-orange-700 dark:text-orange-300", border: "border-orange-500/30" },
  { name: "Rose", value: "bg-rose-500/20 text-rose-700 dark:text-rose-300", border: "border-rose-500/30" },
  { name: "Teal", value: "bg-teal-500/20 text-teal-700 dark:text-teal-300", border: "border-teal-500/30" },
]

type CellData = { text: string; colorIndex: number }

export function RoutineMakerPage() {
  const [grid, setGrid] = useState<Record<string, CellData>>({})
  const [editing, setEditing] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState(0)

  const getCellKey = (day: number, hour: number) => `${day}-${hour}`

  const updateCell = useCallback((key: string, text: string) => {
    setGrid(prev => ({
      ...prev,
      [key]: { text, colorIndex: selectedColor }
    }))
  }, [selectedColor])

  const clearGrid = () => {
    setGrid({})
  }

  const autoFill = () => {
    const subjects = ["Bangla", "English", "Math", "Accounting", "Management", "Finance", "Economics", "ICT", "Break", "Revision"]
    const newGrid: Record<string, CellData> = {}
    days.forEach((_, dayIdx) => {
      hours.forEach((_, hourIdx) => {
        const key = getCellKey(dayIdx, hourIdx)
        if (hourIdx >= 0 && hourIdx <= 11) {
          const subjectIdx = (dayIdx + hourIdx) % subjects.length
          newGrid[key] = { text: subjects[subjectIdx], colorIndex: subjectIdx % colors.length }
        }
      })
    })
    setGrid(newGrid)
  }

  const filledCount = Object.keys(grid).filter(k => grid[k]?.text).length
  const totalSlots = days.length * hours.length
  const progress = Math.round((filledCount / totalSlots) * 100)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Routine Maker</h2>
          <p className="text-sm text-muted-foreground">Plan your weekly study schedule</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={autoFill}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
          >
            <Sparkles className="h-4 w-4" />
            Auto Fill
          </button>
          <button
            onClick={clearGrid}
            className="flex items-center gap-1.5 rounded-lg border border-glass-border bg-glass px-3 py-2 text-sm font-medium text-foreground transition-all hover:bg-glass-strong"
          >
            <RotateCcw className="h-4 w-4" />
            Clear
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="rounded-xl border border-glass-border bg-glass p-4 backdrop-blur-sm">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Schedule Progress</span>
          <span className="font-medium text-foreground">{progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Color Picker */}
      <div className="flex items-center gap-3">
        <Palette className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Color:</span>
        <div className="flex gap-2">
          {colors.map((c, i) => (
            <button
              key={c.name}
              onClick={() => setSelectedColor(i)}
              className={`h-7 w-7 rounded-full ${c.value} border-2 transition-all ${
                selectedColor === i ? `${c.border} scale-110` : "border-transparent"
              }`}
              title={c.name}
            />
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="overflow-x-auto rounded-xl border border-glass-border bg-glass backdrop-blur-sm">
        <table className="w-full min-w-[800px] border-collapse">
          <thead>
            <tr>
              <th className="sticky left-0 border-b border-r border-glass-border bg-glass-strong px-3 py-2 text-left text-xs font-semibold text-muted-foreground">
                Time
              </th>
              {days.map(day => (
                <th key={day} className="border-b border-glass-border px-2 py-2 text-center text-xs font-semibold text-foreground">
                  {day.slice(0, 3)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hours.map((hour, hIdx) => (
              <tr key={hour}>
                <td className="sticky left-0 border-r border-glass-border bg-glass-strong px-3 py-1 text-xs font-medium text-muted-foreground">
                  {hour}
                </td>
                {days.map((_, dIdx) => {
                  const key = getCellKey(dIdx, hIdx)
                  const cell = grid[key]
                  const isEditing = editing === key
                  return (
                    <td
                      key={key}
                      className="border-b border-glass-border p-0.5"
                    >
                      {isEditing ? (
                        <input
                          autoFocus
                          className="h-8 w-full rounded bg-primary/10 px-2 text-xs text-foreground focus:outline-none"
                          defaultValue={cell?.text || ""}
                          onBlur={(e) => {
                            updateCell(key, e.target.value)
                            setEditing(null)
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              updateCell(key, (e.target as HTMLInputElement).value)
                              setEditing(null)
                            }
                          }}
                        />
                      ) : (
                        <button
                          onClick={() => setEditing(key)}
                          className={`flex h-8 w-full items-center justify-center rounded px-1 text-xs transition-all hover:bg-glass-strong ${
                            cell?.text
                              ? `${colors[cell.colorIndex]?.value || ""} font-medium`
                              : "text-muted-foreground/30"
                          }`}
                        >
                          {cell?.text || "-"}
                        </button>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Click any cell to edit. Select a color before editing to color-code your subjects.
      </p>
    </div>
  )
}
