"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { JobDetailModal } from "./job-detail-modal"

interface Job {
  id: string
  taskname: string
  payload: any
  priority: "Low" | "Medium" | "High"
  status: "pending" | "running" | "completed"
  createdat: string
  updatedat: string
}

interface JobsTableProps {
  jobs: Job[]
  onRun: (jobId: string) => void | Promise<void>
  loading: boolean
}

export function JobsTable({ jobs, onRun, loading }: JobsTableProps) {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [runningIds, setRunningIds] = useState<Set<string>>(new Set())

  const handleRun = async (jobId: string) => {
    setRunningIds((prev) => new Set(prev).add(jobId))
    await onRun(jobId)
    setRunningIds((prev) => {
      const next = new Set(prev)
      next.delete(jobId)
      return next
    })
  }
  const getPriorityColor = (priority: Job["priority"]) => {
    switch (priority) {
      case "Low":
        return "bg-gray-700/40 text-gray-300"
      case "Medium":
        return "bg-orange-400/20 text-orange-300"
      case "High":
        return "bg-red-500/20 text-red-300"
    }
  }
  const getStatusColor = (status: Job["status"]) => {
    switch (status) {
      case "pending":
        return "bg-orange-500/20 text-orange-300"
      case "running":
        return "bg-yellow-500/20 text-yellow-300"
      case "completed":
        return "bg-green-500/20 text-green-300"
      default:
        return "bg-gray-600/20 text-gray-300"
    }
  }
  if (loading && jobs.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8">
        Loading jobs...
      </div>
    )
  }

  if (!loading && jobs.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8">
        No jobs yet. Create one to get started!
      </div>
    )
  }

  return (
    <>
      <div className="overflow-x-auto rounded-lg border border-[#333] bg-[#161616]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#333] bg-[#1e1e1e]">
              <th className="text-left py-3 px-4 text-gray-300 font-medium">Task Name</th>
              <th className="text-left py-3 px-4 text-gray-300 font-medium">Priority</th>
              <th className="text-left py-3 px-4 text-gray-300 font-medium">Status</th>
              <th className="text-left py-3 px-4 text-gray-300 font-medium">Created</th>
              <th className="text-left py-3 px-4 text-gray-300 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job) => (
              <tr
                key={job.id}
                className="border-b border-[#2a2a2a] hover:bg-[#262626] transition-colors"
              >
                <td className="py-3 px-4 text-white">{job.taskname}</td>
                <td className="py-3 px-4">
                  <Badge className={`${getPriorityColor(job.priority)} border-0`}>
                    {job.priority}
                  </Badge>
                </td>
                <td className="py-3 px-4">
                  <Badge className={`${getStatusColor(job.status)} border-0 capitalize`}>
                    {job.status}
                  </Badge>
                </td>
                <td className="py-3 px-4 text-gray-400 text-xs">
                  {new Date(job.createdat).toLocaleString()}
                </td>
                <td className="py-3 px-4 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-gray-300 border-[#444] hover:bg-[#2a2a2a]"
                    onClick={() => setSelectedJob(job)}
                  >
                    Details
                  </Button>

                  <Button
                    size="sm"
                    disabled={runningIds.has(job.id) || job.status === "running"}
                    onClick={() => handleRun(job.id)}
                    className="bg-orange-600 hover:bg-orange-500 text-white disabled:opacity-50"
                  >
                    {runningIds.has(job.id) ? "Running..." : "Run"}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedJob && (
        <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />
      )}
    </>
  )
}
