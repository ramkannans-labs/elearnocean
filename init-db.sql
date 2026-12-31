-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Create a sample table for storing vector documents
CREATE TABLE vector_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_text TEXT NOT NULL,
    embedding vector(1536) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Live feed table (for live updates ticker)
CREATE TABLE live_feeds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Users table for authentication (email OTP / Google)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255),
    otp VARCHAR(6),
    otp_expiry TIMESTAMP WITH TIME ZONE,
    is_verified BOOLEAN NOT NULL DEFAULT false,
    provider VARCHAR(50) DEFAULT 'credentials',
    role VARCHAR(50) NOT NULL DEFAULT 'STUDENT',
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Syllabus table (PDF only, admin approval required)
CREATE TABLE syllabus (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    subject VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    description TEXT,
    file_path VARCHAR(500) NOT NULL,
    file_type VARCHAR(10) NOT NULL DEFAULT 'pdf',
    file_size_mb NUMERIC(5,2),
    uploaded_by VARCHAR(255),
    is_approved BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE
);

-- User Profiles table (professional resume & details)
CREATE TABLE user_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE UNIQUE,
    full_name VARCHAR(255),
    headline VARCHAR(255),
    bio TEXT,
    college_name VARCHAR(255),
    department VARCHAR(100),
    graduation_year INT,
    phone_number VARCHAR(50),
    linkedin_url VARCHAR(255),
    github_url VARCHAR(255),
    resume_url VARCHAR(500),
    resume_updated_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE
);

-- Ebooks & Library table (PDF only, admin approval required)
CREATE TABLE ebooks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255),
    subject VARCHAR(100),
    department VARCHAR(100),
    description TEXT,
    file_path VARCHAR(500) NOT NULL,
    file_type VARCHAR(10) NOT NULL DEFAULT 'pdf',
    file_size_mb NUMERIC(5,2),
    uploaded_by VARCHAR(255),
    is_approved BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE
);

-- Placements table (PDF/resume resources, admin approval required)
CREATE TABLE placements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255),
    subject VARCHAR(100),
    department VARCHAR(100),
    description TEXT,
    file_path VARCHAR(500) NOT NULL,
    file_type VARCHAR(10) NOT NULL DEFAULT 'pdf',
    file_size_mb NUMERIC(5,2),
    uploaded_by VARCHAR(255),
    is_approved BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE
);

-- School resources table (K-11/12 resources, admin approval required)
CREATE TABLE schools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255),
    subject VARCHAR(100),
    department VARCHAR(100),
    description TEXT,
    file_path VARCHAR(500) NOT NULL,
    file_type VARCHAR(10) NOT NULL DEFAULT 'pdf',
    file_size_mb NUMERIC(5,2),
    uploaded_by VARCHAR(255),
    is_approved BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE
);

-- GATE question bank table
CREATE TABLE gate_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject VARCHAR(100) NOT NULL,
    question_type VARCHAR(8) NOT NULL DEFAULT 'MCQ',
    question_text TEXT NOT NULL,
    options_json TEXT,
    answer_json TEXT NOT NULL DEFAULT '[]',
    nat_answer DOUBLE PRECISION,
    tolerance DOUBLE PRECISION DEFAULT 0.0,
    difficulty_level INTEGER DEFAULT 2,
    marks INTEGER DEFAULT 1,
    negative_marks DOUBLE PRECISION DEFAULT 0.0,
    explanation TEXT,
    year_tag VARCHAR(50),
    is_approved BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Seed departments
INSERT INTO departments (name, code) VALUES ('Computer Science', 'CSE'), ('Electronics & Communication', 'ECE'), ('Mechanical', 'ME'), ('Civil', 'CE'), ('AI & Data Science', 'AI');
INSERT INTO departments (name, code) VALUES ('Electrical', 'EE'), ('Information Technology', 'IT');

-- Seed live feed
INSERT INTO live_feeds (title, description, category) VALUES ('New GATE Mock Test available', 'Practice with subject-wise MCQ/MSQ/NAT questions', 'announcement');
INSERT INTO live_feeds (title, description, category) VALUES ('Admissions open for 2026', 'Apply to top universities for postgraduate programs', 'news');

-- Seed sample users
INSERT INTO users (email, password, is_verified, provider, role, first_name, last_name) VALUES ('admin@elearnocean.com', '$2a$10$hashplaceholder', true, 'credentials', 'ADMIN', 'Admin', 'User');
INSERT INTO users (email, password, is_verified, provider, role, first_name, last_name) VALUES ('student@elearnocean.com', '$2a$10$hashplaceholder', true, 'credentials', 'STUDENT', 'Student', 'User');

-- Seed sample syllabus (approved)
INSERT INTO syllabus (title, subject, department, description, file_path, file_type, file_size_mb, uploaded_by, is_approved) VALUES
('OS Syllabus', 'Operating Systems', 'Computer Science', 'Semester-wise OS syllabus', '/uploads/syllabus/os-syllabus.pdf', 'pdf', 2.45, 'admin@elearnocean.com', true),
('CN Syllabus', 'Computer Networks', 'Computer Science', 'Networking syllabus PDF', '/uploads/syllabus/cn-syllabus.pdf', 'pdf', 1.89, 'admin@elearnocean.com', true);

-- Seed sample ebooks (approved)
INSERT INTO ebooks (title, author, subject, department, description, file_path, file_type, file_size_mb, uploaded_by, is_approved) VALUES
('Operating Systems Concepts', 'Abraham Silberschatz', 'Operating Systems', 'Computer Science', 'OS fundamentals and memory management', '/uploads/ebooks/os-concepts.pdf', 'pdf', 12.5, 'admin@elearnocean.com', true),
('Computer Networking Top-Down', 'Kurose & Ross', 'Computer Networks', 'Computer Science', 'Network layers and protocols', '/uploads/ebooks/cn-topdown.pdf', 'pdf', 15.2, 'admin@elearnocean.com', true);

-- Seed sample placements (approved)
INSERT INTO placements (title, author, subject, department, description, file_path, file_type, file_size_mb, uploaded_by, is_approved) VALUES
('Coding Interview Patterns', 'TechPrep', 'Aptitude', 'Computer Science', 'Common coding interview questions', '/uploads/placements/coding-patterns.pdf', 'pdf', 8.7, 'admin@elearnocean.com', true),
('Resume Builder Guide', 'CareerHub', 'Resume', 'Computer Science', 'Build an ATS-friendly resume', '/uploads/placements/resume-guide.pdf', 'pdf', 3.4, 'admin@elearnocean.com', true);

-- Seed sample school resources (approved)
INSERT INTO schools (title, author, subject, department, description, file_path, file_type, file_size_mb, uploaded_by, is_approved) VALUES
('Class 10 Math', 'NCERT', 'Mathematics', 'School', 'Foundations of mathematics', '/uploads/schools/class10-math.pdf', 'pdf', 6.1, 'admin@elearnocean.com', true),
('Class 12 Physics', 'NCERT', 'Physics', 'School', 'Physics fundamentals', '/uploads/schools/class12-physics.pdf', 'pdf', 7.9, 'admin@elearnocean.com', true);

-- Seed sample GATE questions (approved)
INSERT INTO gate_questions (subject, question_type, question_text, options_json, answer_json, nat_answer, tolerance, difficulty_level, marks, negative_marks, explanation, year_tag, is_approved) VALUES
('Operating Systems', 'MCQ', 'Which scheduling algorithm minimizes average waiting time?', '["FCFS", "SJF", "Round Robin", "Priority"]', '[1]', NULL, NULL, 2, 1, 0.33, 'Shortest Job First minimizes average waiting time.', 'GATE 2024', true),
('Operating Systems', 'MCQ', 'Which of the following is a deadlock avoidance algorithm?', '["Banker\'s Algorithm", "First Fit", "LRU", "FIFO"]', '[0]', NULL, NULL, 2, 1, 0.33, 'Banker\'s algorithm avoids deadlocks.', 'GATE 2024', true),
('Computer Networks', 'MSQ', 'Which layers use connection-oriented services?', '["Transport", "Network", "Data Link", "Physical"]', '[0,2]', NULL, NULL, 3, 2, 0.66, 'Transport and Data Link layers can be connection-oriented.', 'GATE 2024', true),
('Computer Networks', 'NAT', 'What is the default TTL value in an IPv4 header?', NULL, '[0]', 64, 0.0, 2, 1, 0.0, 'Default IPv4 TTL is 64 hops.', 'GATE 2024', true),
('Database Management Systems', 'MCQ', 'Which normal form removes transitive dependencies?', '["1NF", "2NF", "3NF", "BCNF"]', '[2]', NULL, NULL, 2, 1, 0.33, 'Third Normal Form removes transitive dependencies.', 'GATE 2024', true),
('Operating Systems', 'NAT', 'Calculate 2^10 modulo 1000.', NULL, '[0]', 24, 0.0, 1, 1, 0.0, '2^10 = 1024, modulo 1000 = 24.', 'GATE 2024', true);
