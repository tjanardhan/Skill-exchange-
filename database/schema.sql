-- Users Table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  bio TEXT,
  avatar TEXT,
  role TEXT CHECK (role IN ('learner', 'teacher', 'both')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Skills Table
CREATE TABLE skills (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  type TEXT CHECK (type IN ('offered', 'requested')),
  availability TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Bookings Table
CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  learner_id INTEGER REFERENCES users(id),
  teacher_id INTEGER REFERENCES users(id),
  skill_id INTEGER REFERENCES skills(id),
  status TEXT CHECK (status IN ('pending', 'approved', 'cancelled')) DEFAULT 'pending',
  session_time TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Messages Table (for real-time chat)
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  sender_id INTEGER REFERENCES users(id),
  receiver_id INTEGER REFERENCES users(id),
  content TEXT NOT NULL,
  timestamp TIMESTAMP DEFAULT NOW()
);

-- Reviews Table
CREATE TABLE reviews (
  id SERIAL PRIMARY KEY,
  booking_id INTEGER REFERENCES bookings(id),
  reviewer_id INTEGER REFERENCES users(id),
  reviewee_id INTEGER REFERENCES users(id),
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
