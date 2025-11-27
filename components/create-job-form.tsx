"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

interface CreateJobFormProps {
  onJobCreated: () => void
}

export function CreateJobForm({ onJobCreated }: CreateJobFormProps) {
  const [taskName, setTaskName] = useState<string>("")
  const [payload, setPayload] = useState<string>("{}")
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium")
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      JSON.parse(payload)

      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskName,
          payload: JSON.parse(payload),
          priority,
        }),
      })

      if (!res.ok) throw new Error("Failed to create job")

      setTaskName("")
      setPayload("{}")
      setPriority("Medium")
      onJobCreated()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="bg-[#1c1c1c] border border-[#333] rounded-xl p-1 hover:border-orange-500/30 transition">
      <CardHeader>
        <CardTitle className="text-white">Create Job</CardTitle>
        <CardDescription className="text-gray-400">Schedule a new async task</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm text-gray-300">Task Name</label>
            <input
              className="w-full bg-[#262626] border border-[#333] text-white px-3 py-2 rounded-lg focus:border-orange-500"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="e.g., Send Email Notification"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm text-gray-300">Priority</label>
            <select
              className="w-full bg-[#262626] border border-[#333] text-white px-3 py-2 rounded-lg focus:border-orange-500"
              value={priority}
              onChange={(e) => setPriority(e.target.value as "Low" | "Medium" | "High")}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm text-gray-300">Payload (JSON)</label>
            <textarea
              rows={5}
              className="w-full bg-[#262626] border border-[#333] text-white px-3 py-2 rounded-lg font-mono text-sm focus:border-orange-500"
              value={payload}
              onChange={(e) => setPayload(e.target.value)}
            />
          </div>
          {error && (
            <div className="text-red-400 text-sm bg-red-500/10 px-3 py-2 rounded border border-red-500/20">
              {error}
            </div>
          )}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-500 text-white flex items-center justify-center gap-2 py-2.5 rounded-lg"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Job"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
