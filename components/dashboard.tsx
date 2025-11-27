"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreateJobForm } from "./create-job-form"
import { JobsTable } from "./jobs-table"
import { ClipboardList, Clock, Flame, CheckCircle } from "lucide-react"

export interface Job {
  id: string
  taskname: string
  payload: any
  priority: "Low" | "Medium" | "High"
  status: "pending" | "running" | "completed"
  createdat: string
  updatedat: string
}

export function Dashboard() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [initError, setInitError] = useState<string>("")

  useEffect(() => {
    fetchJobs()
    const interval = setInterval(fetchJobs, 2000)
    return () => clearInterval(interval)
  }, [])

  const fetchJobs = async () => {
    try {
      setInitError("")
      const response = await fetch("/api/jobs")
      if (!response.ok) throw new Error("Failed to fetch jobs")
      const data: Job[] = await response.json()
      setJobs(data)
    } catch (error) {
      console.error(error)
      setInitError("Initializing database… Please try again shortly.")
    } finally {
      setLoading(false)
    }
  }

  const handleJobCreated = () => fetchJobs()

  const handleJobRun = async (jobId: string) => {
    try {
      const res = await fetch(`/api/run-job/${jobId}`, { method: "POST" })
      if (!res.ok) throw new Error("Failed to run job")
      fetchJobs()
    } catch (err) {
      console.error(err)
    }
  }

  const filteredJobs = jobs.filter((job) => {
    const statusMatch = statusFilter === "all" || job.status === statusFilter
    const priorityMatch = priorityFilter === "all" || job.priority === priorityFilter
    return statusMatch && priorityMatch
  })

  const stats = {
    total: jobs.length,
    pending: jobs.filter((j) => j.status === "pending").length,
    running: jobs.filter((j) => j.status === "running").length,
    completed: jobs.filter((j) => j.status === "completed").length,
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-10">
        <div>
          <h1 className="text-4xl md:text-5xl text-white font-semibold">
            Job Scheduler
          </h1>
          <p className="text-gray-400 mt-1">Automate your background tasks easily.</p>
        </div>
        {initError && (
          <Card className="bg-[#1c1c1c] border border-orange-500/40 shadow-orange-500/10 shadow-md">
            <CardContent className="pt-6 flex items-center justify-between">
              <p className="text-orange-400">{initError}</p>
              <Button
                onClick={fetchJobs}
                variant="outline"
                className="border-orange-500/40 text-orange-400 hover:bg-orange-500/10"
              >
                Retry
              </Button>
            </CardContent>
          </Card>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-[#1c1c1c] border border-[#333] hover:border-orange-500/30 transition">
            <CardContent className="pt-6 flex items-center gap-4">
              <ClipboardList className="text-orange-500" />
              <div>
                <p className="text-3xl font-bold text-white">{stats.total}</p>
                <p className="text-gray-400 text-sm">Total Jobs</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1c1c1c] border border-[#333] hover:border-orange-400/30 transition">
            <CardContent className="pt-6 flex items-center gap-4">
              <Clock className="text-orange-400" />
              <div>
                <p className="text-3xl font-bold text-orange-400">{stats.pending}</p>
                <p className="text-gray-400 text-sm">Pending</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1c1c1c] border border-[#333] hover:border-orange-500/40 transition">
            <CardContent className="pt-6 flex items-center gap-4">
              <Flame className="text-orange-500" />
              <div>
                <p className="text-3xl font-bold text-orange-500">{stats.running}</p>
                <p className="text-gray-400 text-sm">Running</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1c1c1c] border border-[#333] hover:border-green-500/40 transition">
            <CardContent className="pt-6 flex items-center gap-4">
              <CheckCircle className="text-green-500" />
              <div>
                <p className="text-3xl font-bold text-green-500">{stats.completed}</p>
                <p className="text-gray-400 text-sm">Completed</p>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <CreateJobForm onJobCreated={handleJobCreated} />

          <Card className="lg:col-span-2 bg-[#1c1c1c] border border-[#333]">
            <CardHeader>
              <CardTitle className="text-white">Jobs</CardTitle>
              <CardDescription className="text-gray-400">
                View & manage active job tasks
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="flex gap-4 mb-6 flex-wrap">
                <select
                  className="bg-[#262626] border border-[#383838] text-white px-4 py-2 rounded-lg"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="running">Running</option>
                  <option value="completed">Completed</option>
                </select>

                <select
                  className="bg-[#262626] border border-[#383838] text-white px-4 py-2 rounded-lg"
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                >
                  <option value="all">All Priority</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <JobsTable
                jobs={filteredJobs}
                onRun={handleJobRun}
                loading={loading}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
