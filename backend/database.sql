-- ProConnect course project database (MySQL / MariaDB)

CREATE DATABASE IF NOT EXISTS proconnect
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE proconnect;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  full_name VARCHAR(200) NOT NULL,
  email VARCHAR(255) NULL,
  phone VARCHAR(50) NULL,
  password_hash VARCHAR(255) NOT NULL,
  title VARCHAR(200) NULL,
  profession VARCHAR(120) NULL,
  location VARCHAR(180) NULL,
  bio TEXT NULL,
  avatar_url VARCHAR(500) NULL,
  open_to TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_users_email (email),
  UNIQUE KEY uniq_users_phone (phone),
  CONSTRAINT chk_users_email_or_phone CHECK (email IS NOT NULL OR phone IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS professionals (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  full_name VARCHAR(200) NOT NULL,
  profession VARCHAR(120) NOT NULL,
  title VARCHAR(200) NOT NULL,
  location VARCHAR(180) NOT NULL,
  bio TEXT NOT NULL,
  skills TEXT NOT NULL,
  experience VARCHAR(80) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  total_connections INT UNSIGNED NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS user_connections (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NOT NULL,
  professional_id INT UNSIGNED NOT NULL,
  status ENUM('connected') NOT NULL DEFAULT 'connected',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_user_professional (user_id, professional_id),
  CONSTRAINT fk_user_connections_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_user_connections_professional FOREIGN KEY (professional_id) REFERENCES professionals(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS jobs (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(220) NOT NULL,
  company VARCHAR(220) NOT NULL,
  location VARCHAR(180) NOT NULL,
  type ENUM('Full-time', 'Part-time', 'Contract', 'Freelance') NOT NULL,
  salary VARCHAR(120) NOT NULL,
  posted_date VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT NOT NULL,
  experience ENUM('Entry', 'Mid', 'Senior') NOT NULL,
  industry VARCHAR(120) NOT NULL,
  is_new TINYINT(1) NOT NULL DEFAULT 0,
  company_logo VARCHAR(500) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS user_saved_jobs (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NOT NULL,
  job_id INT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_user_job (user_id, job_id),
  CONSTRAINT fk_user_saved_jobs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_user_saved_jobs_job FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS events (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(240) NOT NULL,
  type ENUM('Webinar', 'Networking', 'Workshop', 'Conference') NOT NULL,
  event_date VARCHAR(80) NOT NULL,
  event_time VARCHAR(120) NOT NULL,
  location VARCHAR(180) NOT NULL,
  is_virtual TINYINT(1) NOT NULL DEFAULT 0,
  attendees INT UNSIGNED NOT NULL DEFAULT 0,
  max_attendees INT UNSIGNED NOT NULL DEFAULT 0,
  description TEXT NOT NULL,
  host VARCHAR(220) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  is_past TINYINT(1) NOT NULL DEFAULT 0,
  price VARCHAR(80) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS user_event_registrations (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NOT NULL,
  event_id INT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_user_event (user_id, event_id),
  CONSTRAINT fk_user_event_registrations_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_user_event_registrations_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS messages (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NOT NULL,
  professional_id INT UNSIGNED NOT NULL,
  body TEXT NOT NULL,
  is_from_user TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_messages_thread (user_id, professional_id),
  CONSTRAINT fk_messages_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_messages_professional FOREIGN KEY (professional_id) REFERENCES professionals(id) ON DELETE CASCADE
);

INSERT INTO professionals (full_name, profession, title, location, bio, skills, experience, image_url, total_connections)
SELECT * FROM (
  SELECT 'Sarah Chen', 'Software Engineering', 'Senior Software Engineer', 'San Francisco, CA', 'Passionate about building scalable systems and mentoring junior developers.', 'React,Node.js,AWS,Python,System Design', '10+ years', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400', 1250
  UNION ALL SELECT 'Michael Rodriguez', 'Marketing', 'Marketing Director', 'New York, NY', 'Strategic marketing leader with expertise in digital marketing and brand development.', 'Digital Marketing,SEO,Brand Strategy,Analytics,Content Marketing', '8 years', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', 890
  UNION ALL SELECT 'Emily Watson', 'Healthcare', 'Clinical Psychologist', 'Boston, MA', 'Specialized in cognitive behavioral therapy and mental health advocacy.', 'CBT,Mental Health,Counseling,Research,Patient Care', '12 years', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', 650
  UNION ALL SELECT 'David Kim', 'Design', 'UX/UI Designer', 'Seattle, WA', 'Creating beautiful and intuitive user experiences. Love collaborating with developers.', 'Figma,User Research,Prototyping,Design Systems,UI/UX', '6 years', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400', 1100
  UNION ALL SELECT 'Jessica Thompson', 'Finance', 'Financial Analyst', 'Chicago, IL', 'Helping businesses make data-driven financial decisions. CFA Level III candidate.', 'Financial Modeling,Excel,Data Analysis,Forecasting,Risk Management', '7 years', 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400', 780
  UNION ALL SELECT 'Robert Johnson', 'Education', 'High School Math Teacher', 'Austin, TX', 'Making math accessible and fun for students. Educational technology enthusiast.', 'Mathematics,Curriculum Design,EdTech,Mentoring,Assessment', '15 years', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400', 420
  UNION ALL SELECT 'Priya Sharma', 'Legal', 'Corporate Attorney', 'Los Angeles, CA', 'Specializing in corporate law and intellectual property. Advocate for startup legal education.', 'Corporate Law,IP Law,Contract Negotiation,Compliance,Legal Research', '9 years', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400', 950
  UNION ALL SELECT 'James Anderson', 'Engineering', 'Mechanical Engineer', 'Detroit, MI', 'Innovative engineer focused on sustainable manufacturing and automation.', 'CAD,Manufacturing,Automation,Project Management,Quality Control', '11 years', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400', 530
) AS seed_rows
WHERE NOT EXISTS (SELECT 1 FROM professionals LIMIT 1);

INSERT INTO jobs (title, company, location, type, salary, posted_date, description, requirements, experience, industry, is_new, company_logo)
SELECT * FROM (
  SELECT 'Senior Software Engineer', 'TechCorp Solutions', 'San Francisco, CA', 'Full-time', '$120k - $180k', '2 days ago', 'Join our innovative team building cutting-edge solutions.', 'React,TypeScript,Node.js,5+ years experience', 'Senior', 'Technology', 1, 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=100&h=100&fit=crop'
  UNION ALL SELECT 'Product Designer', 'Creative Studio Inc', 'New York, NY', 'Full-time', '$90k - $130k', '1 week ago', 'Design beautiful and functional products for millions of users.', 'Figma,UI/UX,Portfolio required,3+ years experience', 'Mid', 'Design', 0, 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop'
  UNION ALL SELECT 'Marketing Manager', 'Growth Labs', 'Remote', 'Full-time', '$85k - $120k', '3 days ago', 'Lead marketing strategies for high-growth startups.', 'Digital Marketing,SEO/SEM,Analytics,4+ years experience', 'Mid', 'Marketing', 1, 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=100&h=100&fit=crop'
  UNION ALL SELECT 'Data Scientist', 'Analytics Pro', 'Boston, MA', 'Full-time', '$110k - $160k', '5 days ago', 'Work with big data to drive business insights.', 'Python,Machine Learning,SQL,3+ years experience', 'Mid', 'Technology', 0, 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop'
  UNION ALL SELECT 'Content Writer', 'MediaWorks', 'Remote', 'Part-time', '$40 - $80/hour', '1 day ago', 'Create engaging content for digital platforms.', 'SEO Writing,Research,Portfolio,2+ years experience', 'Entry', 'Media', 1, 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=100&h=100&fit=crop'
) AS seed_jobs
WHERE NOT EXISTS (SELECT 1 FROM jobs LIMIT 1);

INSERT INTO events (title, type, event_date, event_time, location, is_virtual, attendees, max_attendees, description, host, image_url, is_past, price)
SELECT * FROM (
  SELECT 'Future of AI in Professional Networking', 'Webinar', 'Dec 15, 2024', '2:00 PM - 3:30 PM EST', 'Online', 1, 234, 500, 'Join industry leaders as they discuss the transformative impact of AI on professional networking and career development.', 'TechConnect Global', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop', 0, 'Free'
  UNION ALL SELECT 'Startup Founders Networking Mixer', 'Networking', 'Dec 20, 2024', '6:00 PM - 9:00 PM PST', 'San Francisco, CA', 0, 87, 150, 'Connect with fellow entrepreneurs and build meaningful relationships in the startup ecosystem.', 'Entrepreneur Hub', 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=400&fit=crop', 0, '$25'
  UNION ALL SELECT 'Advanced Product Design Workshop', 'Workshop', 'Dec 18, 2024', '10:00 AM - 4:00 PM EST', 'New York, NY', 0, 45, 50, 'Hands-on workshop covering advanced design principles and prototyping techniques.', 'Design Academy', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop', 0, '$150'
  UNION ALL SELECT 'Global Tech Conference 2024', 'Conference', 'Jan 10-12, 2025', '9:00 AM - 6:00 PM PST', 'Seattle, WA', 0, 1250, 2000, '3-day conference with keynote speakers and networking opportunities.', 'Global Tech Alliance', 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=400&fit=crop', 0, '$499'
  UNION ALL SELECT 'Women in Tech Leadership Summit', 'Networking', 'Nov 28, 2024', '5:00 PM - 8:00 PM EST', 'Boston, MA', 0, 120, 120, 'Empowering women in technology through networking and mentorship.', 'Women Tech Leaders', 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&h=400&fit=crop', 1, '$30'
  UNION ALL SELECT 'Digital Marketing Trends 2025', 'Webinar', 'Dec 12, 2024', '1:00 PM - 2:00 PM EST', 'Online', 1, 456, 1000, 'Discover the latest trends in digital marketing.', 'Marketing Pros Network', 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&h=400&fit=crop', 1, 'Free'
) AS seed_events
WHERE NOT EXISTS (SELECT 1 FROM events LIMIT 1);
