"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface Job {
  id: string
  taskname: string
  payload: any
  priority: "Low" | "Medium" | "High"
  status: "pending" | "running" | "completed"
  createdat: string
  updatedat: string
}

interface JobDetailModalProps {
  job: Job
  onClose: () => void
}

export function JobDetailModal({ job, onClose }: JobDetailModalProps) {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-[#1c1c1c] border border-[#333] text-white rounded-xl shadow-2xl shadow-black/40">
        <DialogHeader>
          <DialogTitle className="text-white text-lg font-semibold">
            {job.taskname}
          </DialogTitle>
          <DialogDescription className="text-orange-400 font-medium">
            Job Details & Metadata
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <label className="text-gray-400 text-sm">Job ID</label>
            <div className="font-mono text-sm bg-[#262626] border border-[#333] rounded-md p-2 mt-1 text-orange-300 break-all">
              {job.id}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-sm">Status</label>
              <div
                className={`mt-1 inline-block px-3 py-1 rounded-md text-sm font-semibold capitalize 
                  ${
                    job.status === "pending"
                      ? "bg-orange-500/20 text-orange-300"
                      : job.status === "running"
                      ? "bg-yellow-500/20 text-yellow-300"
                      : "bg-green-500/20 text-green-300"
                  }
                `}
              >
                {job.status}
              </div>
            </div>

            <div>
              <label className="text-gray-400 text-sm">Priority</label>
              <div
                className={`mt-1 inline-block px-3 py-1 rounded-md text-sm font-semibold 
                  ${
                    job.priority === "High"
                      ? "bg-red-500/20 text-red-300"
                      : job.priority === "Medium"
                      ? "bg-orange-400/20 text-orange-300"
                      : "bg-gray-600/20 text-gray-300"
                  }
                `}
              >
                {job.priority}
              </div>
            </div>
          </div>
          <div>
            <label className="text-gray-400 text-sm">Payload</label>
            <pre className="font-mono text-sm bg-[#262626] border border-[#333] rounded-md p-3 mt-1 max-h-64 overflow-auto text-gray-200 whitespace-pre-wrap">
{JSON.stringify(job.payload, null, 2)}
            </pre>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-sm">Created</label>
              <div className="text-sm mt-1 text-gray-300">
                {new Date(job.createdat).toLocaleString()}
              </div>
            </div>
            <div>
              <label className="text-gray-400 text-sm">Updated</label>
              <div className="text-sm mt-1 text-gray-300">
                {new Date(job.updatedat).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
