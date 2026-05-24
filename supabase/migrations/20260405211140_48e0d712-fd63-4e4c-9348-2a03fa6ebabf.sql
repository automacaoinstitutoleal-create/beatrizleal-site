
CREATE POLICY "Anyone can delete events"
ON public.analytics_events
FOR DELETE
USING (true);

CREATE POLICY "Anyone can delete sessions"
ON public.analytics_sessions
FOR DELETE
USING (true);
