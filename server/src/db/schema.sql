-- =====================================================
-- PANDHARE CLASSES - Complete Database Schema
-- Transactional + Analytics-Ready Architecture
-- =====================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- CORE TRANSACTIONAL TABLES
-- =====================================================

-- Standards (8th, 9th, 10th)
CREATE TABLE IF NOT EXISTS standards (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  display_name VARCHAR(100) NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Courses (Science, Mathematics per standard)
CREATE TABLE IF NOT EXISTS courses (
  id SERIAL PRIMARY KEY,
  standard_id INTEGER REFERENCES standards(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  subject VARCHAR(50) NOT NULL,
  description TEXT,
  duration_months INTEGER DEFAULT 12,
  total_fees DECIMAL(10,2) NOT NULL DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  academic_year VARCHAR(10) DEFAULT '2025-26',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Users (Students, Parents, Admins, Teachers)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'student' CHECK (role IN ('student','parent','admin','teacher')),
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Student Profiles (extended info)
CREATE TABLE IF NOT EXISTS student_profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE UNIQUE,
  standard_id INTEGER REFERENCES standards(id),
  parent_name VARCHAR(200),
  parent_phone VARCHAR(20),
  parent_email VARCHAR(255),
  date_of_birth DATE,
  address TEXT,
  city VARCHAR(100) DEFAULT 'Yeola',
  school_name VARCHAR(200),
  admission_date DATE DEFAULT CURRENT_DATE,
  blood_group VARCHAR(5),
  emergency_contact VARCHAR(20),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enrollments
CREATE TABLE IF NOT EXISTS enrollments (
  id SERIAL PRIMARY KEY,
  student_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  academic_year VARCHAR(10) DEFAULT '2025-26',
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active','completed','dropped','pending')),
  enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(student_id, course_id, academic_year)
);

-- Payments
CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  student_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  enrollment_id INTEGER REFERENCES enrollments(id),
  amount DECIMAL(10,2) NOT NULL,
  payment_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  payment_method VARCHAR(50) DEFAULT 'cash' CHECK (payment_method IN ('cash','online','upi','bank_transfer','cheque')),
  transaction_id VARCHAR(100),
  status VARCHAR(20) DEFAULT 'completed' CHECK (status IN ('pending','completed','failed','refunded')),
  receipt_number VARCHAR(50),
  notes TEXT,
  recorded_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Fee Structure
CREATE TABLE IF NOT EXISTS fee_structure (
  id SERIAL PRIMARY KEY,
  enrollment_id INTEGER REFERENCES enrollments(id) ON DELETE CASCADE,
  total_fees DECIMAL(10,2) NOT NULL,
  amount_paid DECIMAL(10,2) DEFAULT 0,
  remaining_amount DECIMAL(10,2) GENERATED ALWAYS AS (total_fees - amount_paid) STORED,
  due_date DATE,
  last_payment_date DATE,
  installments_allowed INTEGER DEFAULT 1,
  reminder_sent BOOLEAN DEFAULT false,
  reminder_date TIMESTAMP WITH TIME ZONE,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending','partial','paid','overdue')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Progress Reports
CREATE TABLE IF NOT EXISTS progress_reports (
  id SERIAL PRIMARY KEY,
  student_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(id),
  exam_name VARCHAR(200) NOT NULL,
  exam_date DATE,
  marks_obtained DECIMAL(5,2),
  total_marks DECIMAL(5,2) DEFAULT 100,
  percentage DECIMAL(5,2) GENERATED ALWAYS AS (CASE WHEN total_marks > 0 THEN (marks_obtained / total_marks) * 100 ELSE 0 END) STORED,
  grade VARCHAR(5),
  rank INTEGER,
  remarks TEXT,
  recorded_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Attendance
CREATE TABLE IF NOT EXISTS attendance (
  id SERIAL PRIMARY KEY,
  student_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(id),
  date DATE NOT NULL,
  status VARCHAR(10) DEFAULT 'present' CHECK (status IN ('present','absent','late','excused')),
  marked_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(student_id, course_id, date)
);

-- Announcements
CREATE TABLE IF NOT EXISTS announcements (
  id SERIAL PRIMARY KEY,
  title VARCHAR(300) NOT NULL,
  content TEXT NOT NULL,
  type VARCHAR(30) DEFAULT 'general' CHECK (type IN ('general','urgent','exam','holiday','event','result')),
  priority INTEGER DEFAULT 0,
  is_pinned BOOLEAN DEFAULT false,
  target_standards INTEGER[],
  published_by INTEGER REFERENCES users(id),
  is_published BOOLEAN DEFAULT true,
  published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Calendar Events
CREATE TABLE IF NOT EXISTS calendar_events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(300) NOT NULL,
  description TEXT,
  event_type VARCHAR(30) DEFAULT 'general' CHECK (event_type IN ('exam','holiday','event','deadline','meeting','result','general')),
  start_date DATE NOT NULL,
  end_date DATE,
  standard_id INTEGER REFERENCES standards(id),
  is_all_day BOOLEAN DEFAULT true,
  color VARCHAR(7) DEFAULT '#6366f1',
  created_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contact Inquiries
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  subject VARCHAR(300),
  message TEXT NOT NULL,
  inquiry_type VARCHAR(30) DEFAULT 'general' CHECK (inquiry_type IN ('admission','fee','general','complaint','suggestion')),
  status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new','read','replied','closed')),
  replied_by INTEGER REFERENCES users(id),
  replied_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications
CREATE TABLE IF NOT EXISTS notifications (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(300) NOT NULL,
  message TEXT,
  type VARCHAR(30) DEFAULT 'info',
  is_read BOOLEAN DEFAULT false,
  link VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activity Logs (for analytics and auditing)
CREATE TABLE IF NOT EXISTS activity_logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50),
  entity_id INTEGER,
  details JSONB,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- ANALYTICS-READY VIEWS (Star Schema)
-- =====================================================

-- Dimension: Time
CREATE OR REPLACE VIEW dim_time AS
SELECT DISTINCT
  date::date as date_key,
  EXTRACT(YEAR FROM date) as year,
  EXTRACT(MONTH FROM date) as month,
  EXTRACT(DAY FROM date) as day,
  EXTRACT(QUARTER FROM date) as quarter,
  TO_CHAR(date, 'Day') as day_name,
  TO_CHAR(date, 'Month') as month_name,
  EXTRACT(DOW FROM date) as day_of_week,
  CASE WHEN EXTRACT(DOW FROM date) IN (0,6) THEN true ELSE false END as is_weekend
FROM generate_series('2020-01-01'::date, '2030-12-31'::date, '1 day'::interval) as date;

-- Dimension: Students
CREATE OR REPLACE VIEW dim_students AS
SELECT 
  u.id as student_key,
  u.uuid,
  u.first_name,
  u.last_name,
  u.first_name || ' ' || u.last_name as full_name,
  u.email,
  u.phone,
  sp.standard_id,
  s.display_name as standard_name,
  sp.school_name,
  sp.city,
  sp.admission_date,
  u.is_active,
  u.created_at as registered_at
FROM users u
LEFT JOIN student_profiles sp ON u.id = sp.user_id
LEFT JOIN standards s ON sp.standard_id = s.id
WHERE u.role = 'student';

-- Dimension: Courses
CREATE OR REPLACE VIEW dim_courses AS
SELECT
  c.id as course_key,
  c.name as course_name,
  c.subject,
  s.id as standard_id,
  s.display_name as standard_name,
  c.total_fees,
  c.academic_year,
  c.is_active
FROM courses c
JOIN standards s ON c.standard_id = s.id;

-- Fact: Payments
CREATE OR REPLACE VIEW fact_payments AS
SELECT
  p.id as payment_key,
  p.student_id as student_key,
  p.enrollment_id,
  e.course_id as course_key,
  p.payment_date::date as date_key,
  p.amount,
  p.payment_method,
  p.status,
  p.receipt_number,
  c.subject,
  s.display_name as standard_name,
  c.academic_year
FROM payments p
JOIN enrollments e ON p.enrollment_id = e.id
JOIN courses c ON e.course_id = c.id
JOIN standards s ON c.standard_id = s.id;

-- Fact: Student Progress
CREATE OR REPLACE VIEW fact_student_progress AS
SELECT
  pr.id as progress_key,
  pr.student_id as student_key,
  pr.course_id as course_key,
  pr.exam_date as date_key,
  pr.exam_name,
  pr.marks_obtained,
  pr.total_marks,
  pr.percentage,
  pr.grade,
  pr.rank,
  c.subject,
  s.display_name as standard_name
FROM progress_reports pr
JOIN courses c ON pr.course_id = c.id
JOIN standards s ON c.standard_id = s.id;

-- Fact: Enrollments
CREATE OR REPLACE VIEW fact_enrollments AS
SELECT
  e.id as enrollment_key,
  e.student_id as student_key,
  e.course_id as course_key,
  e.enrolled_at::date as date_key,
  e.status,
  e.academic_year,
  fs.total_fees,
  fs.amount_paid,
  fs.remaining_amount,
  fs.status as fee_status,
  c.subject,
  s.display_name as standard_name
FROM enrollments e
JOIN courses c ON e.course_id = c.id
JOIN standards s ON c.standard_id = s.id
LEFT JOIN fee_structure fs ON e.id = fs.enrollment_id;

-- =====================================================
-- INDEXES for Performance
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_enrollments_student ON enrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_course ON enrollments(course_id);
CREATE INDEX IF NOT EXISTS idx_payments_student ON payments(student_id);
CREATE INDEX IF NOT EXISTS idx_payments_date ON payments(payment_date);
CREATE INDEX IF NOT EXISTS idx_progress_student ON progress_reports(student_id);
CREATE INDEX IF NOT EXISTS idx_attendance_student_date ON attendance(student_id, date);
CREATE INDEX IF NOT EXISTS idx_announcements_published ON announcements(is_published, published_at);
CREATE INDEX IF NOT EXISTS idx_activity_logs_user ON activity_logs(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, is_read);
