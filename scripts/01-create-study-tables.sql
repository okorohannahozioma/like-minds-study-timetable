-- Create students table
CREATE TABLE IF NOT EXISTS students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Create study sessions table
CREATE TABLE IF NOT EXISTS study_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week TEXT NOT NULL,
  day_type TEXT NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  courses TEXT NOT NULL,
  activity TEXT NOT NULL,
  week_start_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Create completions table
CREATE TABLE IF NOT EXISTS session_completions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  session_id UUID NOT NULL REFERENCES study_sessions(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
  UNIQUE(student_id, session_id)
);

-- Insert students
INSERT INTO students (name) VALUES
  ('Chigozie'),
  ('Blessing'),
  ('Ozioma')
ON CONFLICT (name) DO NOTHING;

-- Insert study sessions for the week
-- Sunday - Study Day
INSERT INTO study_sessions (day_of_week, day_type, start_time, end_time, courses, activity, week_start_date)
VALUES
  ('Sunday', 'Study Day', '8:00 AM', '10:00 AM', 'GST 111', 'Deep reading and summaries', '2026-03-15'),
  ('Sunday', 'Study Day', '10:30 AM', '12:30 PM', 'ECO 101', 'Study concepts and examples', '2026-03-15'),
  ('Sunday', 'Study Day', '2:00 PM', '3:30 PM', 'SOC 101', 'Review theories and definitions', '2026-03-15'),
  ('Sunday', 'Study Day', '8:00 PM', '11:00 PM', 'GST, ECO, SOC', 'Night revision and summary notes', '2026-03-15'),
  
  -- Monday - Test Day
  ('Monday', 'Test Day', '1:00 PM', '2:00 PM', 'GST, ECO, SOC', 'Simulated exam with past questions', '2026-03-15'),
  ('Monday', 'Test Day', '2:00 PM', '3:00 PM', 'GST, ECO, SOC', 'Mark answers together', '2026-03-15'),
  ('Monday', 'Test Day', '3:00 PM', '4:00 PM', 'GST, ECO, SOC', 'Explanations and corrections', '2026-03-15'),
  ('Monday', 'Test Day', '8:00 PM', '11:00 PM', 'Weak areas', 'Light revision after discussion', '2026-03-15'),
  
  -- Tuesday - Study Day
  ('Tuesday', 'Study Day', '8:00 AM', '10:00 AM', 'LIS 111', 'Deep reading and notes', '2026-03-15'),
  ('Tuesday', 'Study Day', '10:30 AM', '12:30 PM', 'LIS 114', 'Study concepts and examples', '2026-03-15'),
  ('Tuesday', 'Study Day', '2:00 PM', '3:30 PM', 'LIS 112', 'Review notes', '2026-03-15'),
  ('Tuesday', 'Study Day', '8:00 PM', '11:00 PM', 'LIS courses', 'Night revision', '2026-03-15'),
  
  -- Wednesday - Test Day
  ('Wednesday', 'Test Day', '1:00 PM', '2:00 PM', 'LIS 111, LIS 114, LIS 112', 'Simulated exam practice', '2026-03-15'),
  ('Wednesday', 'Test Day', '2:00 PM', '3:00 PM', 'LIS courses', 'Mark answers together', '2026-03-15'),
  ('Wednesday', 'Test Day', '3:00 PM', '4:00 PM', 'LIS courses', 'Discuss explanations', '2026-03-15'),
  ('Wednesday', 'Test Day', '8:00 PM', '11:00 PM', 'Difficult LIS topics', 'Night revision', '2026-03-15'),
  
  -- Thursday - Study Day
  ('Thursday', 'Study Day', '8:00 AM', '10:00 AM', 'UPH LIS 102', 'Deep reading', '2026-03-15'),
  ('Thursday', 'Study Day', '10:30 AM', '12:30 PM', 'GST revision', 'Review notes and practice answers', '2026-03-15'),
  ('Thursday', 'Study Day', '2:00 PM', '3:30 PM', 'ECO revision', 'Focus on difficult areas', '2026-03-15'),
  ('Thursday', 'Study Day', '8:00 PM', '11:00 PM', 'Same courses', 'Night revision', '2026-03-15'),
  
  -- Friday - Test Day
  ('Friday', 'Test Day', '1:00 PM', '2:00 PM', 'UPH LIS 102, GST, ECO', 'Past question simulation', '2026-03-15'),
  ('Friday', 'Test Day', '2:00 PM', '3:00 PM', 'UPH LIS 102, GST, ECO', 'Mark answers together', '2026-03-15'),
  ('Friday', 'Test Day', '3:00 PM', '4:00 PM', 'UPH LIS 102, GST, ECO', 'Discussion and explanations', '2026-03-15'),
  ('Friday', 'Test Day', '8:00 PM', '11:00 PM', 'Weak topics', 'Light revision', '2026-03-15'),
  
  -- Saturday - Personal Study Day
  ('Saturday', 'Personal Study Day', '8:00 AM', '10:00 AM', 'SOC revision', 'Review definitions and theories', '2026-03-15'),
  ('Saturday', 'Personal Study Day', '10:30 AM', '12:30 PM', 'LIS courses revision', 'Go over summaries', '2026-03-15'),
  ('Saturday', 'Personal Study Day', '2:00 PM', '3:30 PM', 'Any weak course', 'Personal revision', '2026-03-15'),
  ('Saturday', 'Personal Study Day', '8:00 PM', '11:00 PM', 'Any course', 'Light reading and recap', '2026-03-15')
ON CONFLICT DO NOTHING;

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_sessions_day ON study_sessions(day_of_week);
CREATE INDEX IF NOT EXISTS idx_completions_student ON session_completions(student_id);
CREATE INDEX IF NOT EXISTS idx_completions_session ON session_completions(session_id);
