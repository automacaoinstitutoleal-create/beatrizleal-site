
-- Analytics events table
CREATE TABLE public.analytics_events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  type TEXT NOT NULL,
  category TEXT NOT NULL,
  session_id TEXT NOT NULL,
  meta JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Analytics sessions table
CREATE TABLE public.analytics_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL UNIQUE,
  max_scroll INTEGER NOT NULL DEFAULT 0,
  max_video_progress INTEGER NOT NULL DEFAULT 0,
  converted BOOLEAN NOT NULL DEFAULT false,
  time_on_page INTEGER NOT NULL DEFAULT 0,
  scroll_milestones INTEGER[] DEFAULT '{}',
  time_milestones INTEGER[] DEFAULT '{}',
  video_milestones INTEGER[] DEFAULT '{}',
  last_activity TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Indexes for performance
CREATE INDEX idx_events_type ON public.analytics_events(type);
CREATE INDEX idx_events_session ON public.analytics_events(session_id);
CREATE INDEX idx_events_created ON public.analytics_events(created_at);
CREATE INDEX idx_sessions_last_activity ON public.analytics_sessions(last_activity);
CREATE INDEX idx_sessions_created ON public.analytics_sessions(created_at);

-- Enable RLS
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_sessions ENABLE ROW LEVEL SECURITY;

-- Anyone can insert events (anonymous visitors)
CREATE POLICY "Anyone can insert events"
ON public.analytics_events
FOR INSERT
WITH CHECK (true);

-- Anyone can read events (dashboard needs it)
CREATE POLICY "Anyone can read events"
ON public.analytics_events
FOR SELECT
USING (true);

-- Anyone can insert sessions
CREATE POLICY "Anyone can insert sessions"
ON public.analytics_sessions
FOR INSERT
WITH CHECK (true);

-- Anyone can read sessions
CREATE POLICY "Anyone can read sessions"
ON public.analytics_sessions
FOR SELECT
USING (true);

-- Anyone can update sessions (to update scroll, time, etc.)
CREATE POLICY "Anyone can update sessions"
ON public.analytics_sessions
FOR UPDATE
USING (true);
