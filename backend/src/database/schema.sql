-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Content History table (every generation saved here)
CREATE TABLE IF NOT EXISTS content_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  template VARCHAR(100) NOT NULL,
  platform VARCHAR(100),
  language VARCHAR(50) NOT NULL DEFAULT 'english',
  tone VARCHAR(50),
  prompt TEXT NOT NULL,
  generated_content TEXT NOT NULL,
  hashtags TEXT[],
  seo_keywords TEXT[],
  cta TEXT,
  image_prompt TEXT,
  ai_provider VARCHAR(50),
  generation_time_ms INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved Content table
CREATE TABLE IF NOT EXISTS saved_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  tags TEXT[],
  category VARCHAR(100),
  language VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Templates table
CREATE TABLE IF NOT EXISTS templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  system_prompt TEXT,
  icon_name VARCHAR(100),
  estimated_time VARCHAR(50),
  default_platform VARCHAR(100),
  popular BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Analytics table
CREATE TABLE IF NOT EXISTS analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  template VARCHAR(100),
  generation_time_ms INTEGER,
  ai_provider VARCHAR(50),
  tokens_used INTEGER,
  language VARCHAR(50),
  success BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_content_history_user_id ON content_history(user_id);
CREATE INDEX IF NOT EXISTS idx_content_history_template ON content_history(template);
CREATE INDEX IF NOT EXISTS idx_content_history_created_at ON content_history(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_saved_content_user_id ON saved_content(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics(created_at DESC);

-- Row Level Security
ALTER TABLE content_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_content ENABLE ROW LEVEL SECURITY;

-- Public read policy for anonymous users (for MVP)
CREATE POLICY "Allow public read on history" ON content_history FOR SELECT USING (true);
CREATE POLICY "Allow public insert on history" ON content_history FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public delete own history" ON content_history FOR DELETE USING (true);
CREATE POLICY "Allow public read on saved" ON saved_content FOR SELECT USING (true);
CREATE POLICY "Allow public insert on saved" ON saved_content FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public delete saved" ON saved_content FOR DELETE USING (true);

-- Insert seed default templates
INSERT INTO templates (title, category, description, system_prompt, icon_name, estimated_time, default_platform, popular)
VALUES
('Instagram Reels Script', 'social', 'Create highly engaging Instagram reel scripts with hook, body, and CTA.', 'You are an expert Instagram content creator. Write a compelling reel script with a hook, main content, and a strong CTA.', 'instagram', '30s', 'instagram', true),
('YouTube Video Script', 'video', 'Comprehensive YouTube video script with intro, body, and outro.', 'You are a veteran YouTube scriptwriter. Create an engaging video script that maximizes viewer retention.', 'youtube', '60s', 'youtube', true),
('Teacher Lesson Plan', 'education', 'Structured lesson plans for teachers and educators.', 'You are an experienced educator. Create a clear, engaging, and comprehensive lesson plan for the given topic.', 'teacher', '45s', 'none', false),
('Business Proposal', 'business', 'Professional business proposals and pitches.', 'You are a top-tier business consultant. Write a persuasive and professional business proposal for the provided scenario.', 'business', '60s', 'none', false),
('Festival Greeting', 'social', 'Warm and culturally appropriate festival greetings.', 'You are a creative writer specializing in cultural greetings. Write a warm and celebratory festival message.', 'festival', '15s', 'whatsapp', true),
('SEO Blog Post', 'blog', 'SEO-optimized blog posts with keywords and proper structure.', 'You are an expert SEO copywriter. Write an optimized blog post with proper headings, keywords, and engaging content.', 'seo', '90s', 'web', true),
('LinkedIn Post', 'social', 'Professional LinkedIn posts for networking and thought leadership.', 'You are a personal branding expert. Write an engaging LinkedIn post that encourages discussion and networking.', 'linkedin', '30s', 'linkedin', true),
('Public Speech', 'event', 'Inspiring speeches for public events or ceremonies.', 'You are an expert speechwriter. Write an inspiring and impactful speech tailored to the specified audience and occasion.', 'speech', '60s', 'none', false);
