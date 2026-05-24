// Analytics service — Supabase-based event tracking + Meta Pixel integration
import { supabase } from "@/integrations/supabase/client";

export type EventCategory = "conversion" | "engagement" | "abandonment" | "pageview";

const SESSION_ID_KEY = "lp_session_id";

const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

export function getSessionId(): string {
  let id = sessionStorage.getItem(SESSION_ID_KEY);
  if (!id) {
    id = uid();
    sessionStorage.setItem(SESSION_ID_KEY, id);
  }
  return id;
}

// Ensure session exists in DB
let sessionReady = false;
export async function getOrCreateSession(abVariant?: "A" | "B" | "C") {
  const sessionId = getSessionId();
  if (sessionReady && !abVariant) return;

  const { data } = await supabase
    .from("analytics_sessions")
    .select("session_id, ab_variant")
    .eq("session_id", sessionId)
    .maybeSingle();

  if (!data) {
    await supabase
      .from("analytics_sessions")
      .insert([{ session_id: sessionId, ...(abVariant ? { ab_variant: abVariant } : {}) }] as any);
  } else if (abVariant && data.ab_variant !== abVariant) {
    await supabase
      .from("analytics_sessions")
      .update({ ab_variant: abVariant, last_activity: new Date().toISOString() } as any)
      .eq("session_id", sessionId);
  }

  sessionReady = true;
}

// Update session in DB (fire and forget)
function updateSession(updates: Record<string, unknown>) {
  const sessionId = getSessionId();
  supabase
    .from("analytics_sessions")
    .update({ ...updates, last_activity: new Date().toISOString() } as any)
    .eq("session_id", sessionId)
    .then();
}

// Dedup tracking (in-memory per page load)
const firedEvents = new Set<string>();

export function trackEvent(
  type: string,
  category: EventCategory,
  meta?: Record<string, unknown>,
  options?: { dedupKey?: string; pixelEvent?: string; pixelParams?: Record<string, unknown> }
) {
  const sessionId = getSessionId();
  const dedupKey = options?.dedupKey || `${sessionId}_${type}_${JSON.stringify(meta || {})}`;
  if (firedEvents.has(dedupKey)) return;
  firedEvents.add(dedupKey);

  // Insert event to DB (fire and forget)
  supabase
    .from("analytics_events")
    .insert([{ type, category, session_id: sessionId, meta: (meta || {}) as any }])
    .then();

  // Fire Meta Pixel event
  if (options?.pixelEvent && typeof window !== "undefined" && (window as any).fbq) {
    (window as any).fbq("trackCustom", options.pixelEvent, {
      ...options.pixelParams,
      eventType: type,
      ...meta,
    });
  }
}

// Convenience trackers — no async DB reads, just write
export function trackBackRedirectView() {
  trackEvent("backredirect_view", "pageview", { page: "desconto" }, {
    dedupKey: `${getSessionId()}_backredirect_view`,
    pixelEvent: "BackRedirectView",
  });
}

export function trackWhatsAppClick(source: string) {
  trackEvent("whatsapp_click", "conversion", { source }, {
    pixelEvent: "WhatsAppClick",
    pixelParams: { source },
  });
  updateSession({ converted: true });
}

export function trackScrollDepth(percent: number) {
  trackEvent("scroll_depth", "engagement", { percent }, {
    dedupKey: `${getSessionId()}_scroll_${percent}`,
    pixelEvent: "ScrollDepth",
    pixelParams: { percent },
  });
  updateSession({
    max_scroll: percent,
    scroll_milestones: undefined, // Will be handled by raw event data
  });
  // Update max_scroll properly
  supabase
    .from("analytics_sessions")
    .select("max_scroll, scroll_milestones")
    .eq("session_id", getSessionId())
    .maybeSingle()
    .then(({ data }) => {
      const currentMax = data?.max_scroll || 0;
      const milestones = data?.scroll_milestones || [];
      supabase
        .from("analytics_sessions")
        .update({
          max_scroll: Math.max(currentMax, percent),
          scroll_milestones: [...milestones, percent],
          last_activity: new Date().toISOString(),
        } as any)
        .eq("session_id", getSessionId())
        .then();
    });
}

export function trackTimeOnPage(seconds: number) {
  trackEvent("time_on_page", "engagement", { seconds }, {
    dedupKey: `${getSessionId()}_time_${seconds}`,
    pixelEvent: "TimeOnPage",
    pixelParams: { seconds },
  });
  supabase
    .from("analytics_sessions")
    .select("time_milestones")
    .eq("session_id", getSessionId())
    .maybeSingle()
    .then(({ data }) => {
      const milestones = data?.time_milestones || [];
      supabase
        .from("analytics_sessions")
        .update({
          time_on_page: seconds,
          time_milestones: [...milestones, seconds],
          last_activity: new Date().toISOString(),
        } as any)
        .eq("session_id", getSessionId())
        .then();
    });
}

export function trackVideoProgress(percent: number) {
  trackEvent("video_progress", "engagement", { percent }, {
    dedupKey: `${getSessionId()}_video_${percent}`,
    pixelEvent: "VideoProgress",
    pixelParams: { percent },
  });
  supabase
    .from("analytics_sessions")
    .select("max_video_progress, video_milestones")
    .eq("session_id", getSessionId())
    .maybeSingle()
    .then(({ data }) => {
      const currentMax = data?.max_video_progress || 0;
      const milestones = data?.video_milestones || [];
      supabase
        .from("analytics_sessions")
        .update({
          max_video_progress: Math.max(currentMax, percent),
          video_milestones: [...milestones, percent],
          last_activity: new Date().toISOString(),
        } as any)
        .eq("session_id", getSessionId())
        .then();
    });
}

export function trackExitWithoutConversion() {
  // Use sendBeacon-friendly approach — just fire the event
  trackEvent("exit_without_conversion", "abandonment", {}, {
    pixelEvent: "ExitNoConversion",
  });
}

// Dashboard data aggregation
export interface ABMetrics {
  variant: string;
  visitors: number;
  conversions: number;
  conversionRate: number;
  whatsappClicks: number;
  avgTimeOnPage: number;
  avgScrollDepth: number;
  avgVideoProgress: number;
  funnelEngaged: number;
  exitWithoutConversion: number;
}

export interface DashboardData {
  liveVisitors: number;
  totalVisitors: number;
  backRedirectViews: number;
  backRedirectClicks: number;
  backRedirectConversionRate: number;
  totalWhatsAppClicks: number;
  conversionRate: number;
  avgTimeOnPage: number;
  avgScrollDepth: number;
  avgVideoProgress: number;
  exitWithoutConversion: number;
  exitRate: number;
  funnelVisited: number;
  funnelEngaged: number;
  funnelConverted: number;
  scrollDistribution: Record<number, number>;
  timeDistribution: Record<number, number>;
  videoDistribution: Record<number, number>;
  exitByScroll: Record<number, number>;
  exitByTime: Record<number, number>;
  dailyVisitors: Record<string, number>;
  dailyConversions: Record<string, number>;
  abMetrics: ABMetrics[];
}

async function fetchAllFromTable(table: "analytics_events" | "analytics_sessions", dateFrom?: string, dateTo?: string) {
  const PAGE = 1000;
  let all: any[] = [];
  let from = 0;
  while (true) {
    let query = supabase.from(table).select("*");
    if (dateFrom) query = query.gte("created_at", dateFrom);
    if (dateTo) query = query.lte("created_at", dateTo);
    const { data } = await query.range(from, from + PAGE - 1);
    if (!data || data.length === 0) break;
    all = all.concat(data);
    if (data.length < PAGE) break;
    from += PAGE;
  }
  return all;
}

export async function getDashboardData(dateFrom?: string, dateTo?: string): Promise<DashboardData> {
  const [events, sessions] = await Promise.all([
    fetchAllFromTable("analytics_events", dateFrom, dateTo),
    fetchAllFromTable("analytics_sessions", dateFrom, dateTo),
  ]);

  const latestSessionById = new Map<string, any>();
  sessions.forEach((session) => {
    const existing = latestSessionById.get(session.session_id);
    const currentTs = new Date(session.last_activity || session.created_at).getTime();
    const existingTs = existing ? new Date(existing.last_activity || existing.created_at).getTime() : -Infinity;
    if (!existing || currentTs >= existingTs) {
      latestSessionById.set(session.session_id, session);
    }
  });

  const uniqueSessions = Array.from(latestSessionById.values());
  const pageviewEvents = events.filter((event) => event.type === "pageview");
  const pageviewVariantBySession = new Map<string, string>();

  pageviewEvents.forEach((event) => {
    const variant = (event.meta as any)?.ab_variant;
    if (variant && !pageviewVariantBySession.has(event.session_id)) {
      pageviewVariantBySession.set(event.session_id, variant);
    }
  });

  const getSessionVariant = (sessionId: string) => {
    const session = latestSessionById.get(sessionId);
    return session?.ab_variant || pageviewVariantBySession.get(sessionId) || null;
  };

  const now = Date.now();
  const LIVE_THRESHOLD = 5 * 60 * 1000;
  const liveVisitors = uniqueSessions.filter(s => (now - new Date(s.last_activity).getTime()) < LIVE_THRESHOLD).length;

  const totalVisitors = new Set(pageviewEvents.map(e => e.session_id)).size || uniqueSessions.length;
  const whatsappEvents = events.filter(e => e.type === "whatsapp_click");
  const totalWhatsAppClicks = whatsappEvents.length;
  const conversionRate = totalVisitors > 0 ? (totalWhatsAppClicks / totalVisitors) * 100 : 0;

  const backRedirectViews = events.filter(e => e.type === "backredirect_view").length;
  const backRedirectClicks = whatsappEvents.filter(e => (e.meta as any)?.source === "desconto").length;
  const backRedirectConversionRate = backRedirectViews > 0 ? (backRedirectClicks / backRedirectViews) * 100 : 0;

  const avgTimeOnPage = uniqueSessions.length > 0
    ? uniqueSessions.reduce((sum, s) => sum + (s.time_on_page || 0), 0) / uniqueSessions.length : 0;

  const avgScrollDepth = uniqueSessions.length > 0
    ? uniqueSessions.reduce((sum, s) => sum + (s.max_scroll || 0), 0) / uniqueSessions.length : 0;

  const avgVideoProgress = uniqueSessions.length > 0
    ? uniqueSessions.reduce((sum, s) => sum + (s.max_video_progress || 0), 0) / uniqueSessions.length : 0;

  const exitEvents = events.filter(e => e.type === "exit_without_conversion");
  const exitWithoutConversion = exitEvents.length;
  const exitRate = totalVisitors > 0 ? (exitWithoutConversion / totalVisitors) * 100 : 0;

  const funnelVisited = totalVisitors;
  const funnelEngaged = uniqueSessions.filter(s => (s.time_on_page || 0) >= 10 || (s.max_scroll || 0) >= 25).length;
  const funnelConverted = uniqueSessions.filter(s => s.converted).length;

  const scrollDistribution: Record<number, number> = { 25: 0, 50: 0, 75: 0, 100: 0 };
  const timeDistribution: Record<number, number> = { 10: 0, 30: 0, 60: 0 };
  const videoDistribution: Record<number, number> = { 25: 0, 50: 0, 75: 0, 100: 0 };

  uniqueSessions.forEach(s => {
    [25, 50, 75, 100].forEach(m => { if ((s.max_scroll || 0) >= m) scrollDistribution[m]++; });
    [10, 30, 60].forEach(m => { if ((s.time_on_page || 0) >= m) timeDistribution[m]++; });
    [25, 50, 75, 100].forEach(m => { if ((s.max_video_progress || 0) >= m) videoDistribution[m]++; });
  });

  const exitByScroll: Record<number, number> = { 0: 0, 25: 0, 50: 0, 75: 0 };
  const exitByTime: Record<number, number> = { 10: 0, 30: 0, 60: 0 };
  exitEvents.forEach(e => {
    const meta = e.meta as any;
    const scroll = meta?.maxScroll || 0;
    if (scroll < 25) exitByScroll[0]++;
    else if (scroll < 50) exitByScroll[25]++;
    else if (scroll < 75) exitByScroll[50]++;
    else exitByScroll[75]++;

    const time = meta?.timeOnPage || 0;
    if (time < 10) exitByTime[10]++;
    else if (time < 30) exitByTime[30]++;
    else exitByTime[60]++;
  });

  const dailyVisitors: Record<string, number> = {};
  const dailyConversions: Record<string, number> = {};
  uniqueSessions.forEach(s => {
    const day = new Date(s.created_at).toISOString().slice(0, 10);
    dailyVisitors[day] = (dailyVisitors[day] || 0) + 1;
    if (s.converted) dailyConversions[day] = (dailyConversions[day] || 0) + 1;
  });

  const abMap: Record<string, { sessions: any[]; whatsappClicks: number; exitCount: number }> = {};
  uniqueSessions.forEach(s => {
    const variant = getSessionVariant(s.session_id);
    if (!variant) return;
    if (!abMap[variant]) abMap[variant] = { sessions: [], whatsappClicks: 0, exitCount: 0 };
    abMap[variant].sessions.push(s);
  });

  whatsappEvents.forEach(e => {
    const variant = getSessionVariant(e.session_id);
    if (!variant || !abMap[variant]) return;
    abMap[variant].whatsappClicks++;
  });

  exitEvents.forEach(e => {
    const variant = getSessionVariant(e.session_id);
    if (!variant || !abMap[variant]) return;
    abMap[variant].exitCount++;
  });

  const abMetrics: ABMetrics[] = Object.entries(abMap).map(([variant, d]) => {
    const visitors = d.sessions.length;
    const conversions = d.sessions.filter(s => s.converted).length;
    const engaged = d.sessions.filter(s => (s.time_on_page || 0) >= 10 || (s.max_scroll || 0) >= 25).length;
    const avgTime = visitors > 0 ? d.sessions.reduce((sum, s) => sum + (s.time_on_page || 0), 0) / visitors : 0;
    const avgScroll = visitors > 0 ? d.sessions.reduce((sum, s) => sum + (s.max_scroll || 0), 0) / visitors : 0;
    const avgVideo = visitors > 0 ? d.sessions.reduce((sum, s) => sum + (s.max_video_progress || 0), 0) / visitors : 0;
    return {
      variant,
      visitors,
      conversions,
      conversionRate: visitors > 0 ? (conversions / visitors) * 100 : 0,
      whatsappClicks: d.whatsappClicks,
      avgTimeOnPage: avgTime,
      avgScrollDepth: avgScroll,
      avgVideoProgress: avgVideo,
      funnelEngaged: engaged,
      exitWithoutConversion: d.exitCount,
    };
  });

  return {
    liveVisitors, totalVisitors, totalWhatsAppClicks, conversionRate,
    backRedirectViews, backRedirectClicks, backRedirectConversionRate,
    avgTimeOnPage, avgScrollDepth, avgVideoProgress,
    exitWithoutConversion, exitRate,
    funnelVisited, funnelEngaged, funnelConverted,
    scrollDistribution, timeDistribution, videoDistribution,
    exitByScroll, exitByTime,
    dailyVisitors, dailyConversions,
    abMetrics,
  };
}

export async function exportAnalyticsJSON() {
  const dashboard = await getDashboardData();
  const [events, sessions] = await Promise.all([
    fetchAllFromTable("analytics_events"),
    fetchAllFromTable("analytics_sessions"),
  ]);
  return {
    events,
    sessions,
    dashboard,
    exportedAt: new Date().toISOString(),
  };
}

export async function clearAnalytics() {
  await Promise.all([
    supabase.from("analytics_events").delete().neq("id", "00000000-0000-0000-0000-000000000000"),
    supabase.from("analytics_sessions").delete().neq("id", "00000000-0000-0000-0000-000000000000"),
  ]);
}
