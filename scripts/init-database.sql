-- Create jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id VARCHAR(36) PRIMARY KEY,
  taskName VARCHAR(255) NOT NULL,
  payload JSON NOT NULL,
  priority VARCHAR(20) NOT NULL DEFAULT 'Medium',
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_priority (priority),
  INDEX idx_createdAt (createdAt)
);

-- Create webhook_logs table
CREATE TABLE IF NOT EXISTS webhook_logs (
  id VARCHAR(36) PRIMARY KEY,
  jobId VARCHAR(36) NOT NULL,
  url VARCHAR(512) NOT NULL,
  payload JSON NOT NULL,
  statusCode INT NOT NULL,
  response LONGTEXT,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (jobId) REFERENCES jobs(id) ON DELETE CASCADE,
  INDEX idx_jobId (jobId),
  INDEX idx_createdAt (createdAt)
);
