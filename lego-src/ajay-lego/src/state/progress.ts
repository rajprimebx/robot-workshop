const KEY = 'ajay-master-builder-progress-v1'

export interface ProgressState {
  completed: string[]
  lastManual?: string
  lastStep?: number
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { completed: [] }
    const parsed = JSON.parse(raw) as ProgressState
    return { completed: parsed.completed ?? [], lastManual: parsed.lastManual, lastStep: parsed.lastStep }
  } catch {
    return { completed: [] }
  }
}

export function saveProgress(next: ProgressState) {
  localStorage.setItem(KEY, JSON.stringify(next))
}

export function markComplete(manualId: string) {
  const current = loadProgress()
  if (!current.completed.includes(manualId)) current.completed.push(manualId)
  delete current.lastManual
  delete current.lastStep
  saveProgress(current)
  return current
}

export function rememberStep(manualId: string, step: number) {
  const current = loadProgress()
  saveProgress({ ...current, lastManual: manualId, lastStep: step })
}
