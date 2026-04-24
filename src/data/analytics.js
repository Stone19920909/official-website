const defaultAnalyticsConfig = {
  enabled: true,
  trackPageViews: true,
  trackUserActions: true,
  trackEvents: true,
  storageKey: 'website_analytics',
  sessionKey: 'website_session'
}

const defaultEventTypes = [
  'page_view',
  'click',
  'form_submit',
  'search',
  'filter',
  'job_view',
  'apply_job',
  'download',
  'scroll',
  'hover'
]

function initAnalytics() {
  const today = new Date().toISOString().split('T')[0]
  const sessionId = generateSessionId()
  
  let analyticsData = getAnalyticsData()
  
  if (!analyticsData) {
    analyticsData = {
      totalVisits: 0,
      uniqueVisitors: 0,
      pageViews: {},
      dailyStats: {},
      events: [],
      sessions: [],
      visitorIds: []
    }
  }
  
  const visitorId = getOrCreateVisitorId()
  const isNewVisitor = !analyticsData.visitorIds.includes(visitorId)
  
  if (isNewVisitor) {
    analyticsData.visitorIds.push(visitorId)
    analyticsData.uniqueVisitors++
  }
  
  analyticsData.totalVisits++
  
  if (!analyticsData.dailyStats[today]) {
    analyticsData.dailyStats[today] = {
      visits: 0,
      uniqueVisitors: 0,
      pageViews: {},
      events: [],
      newVisitors: 0
    }
  }
  
  analyticsData.dailyStats[today].visits++
  if (isNewVisitor) {
    analyticsData.dailyStats[today].newVisitors++
  }
  
  const session = {
    id: sessionId,
    visitorId: visitorId,
    startTime: new Date().toISOString(),
    endTime: null,
    pageViews: [],
    events: [],
    isNewVisitor: isNewVisitor
  }
  
  analyticsData.sessions.push(session)
  sessionStorage.setItem(defaultAnalyticsConfig.sessionKey, sessionId)
  
  saveAnalyticsData(analyticsData)
  
  return {
    analyticsData,
    sessionId,
    visitorId,
    isNewVisitor
  }
}

function trackPageView(page, title) {
  const analyticsData = getAnalyticsData()
  const today = new Date().toISOString().split('T')[0]
  const sessionId = sessionStorage.getItem(defaultAnalyticsConfig.sessionKey)
  
  if (!analyticsData) return
  
  const pageView = {
    page: page,
    title: title,
    timestamp: new Date().toISOString(),
    sessionId: sessionId
  }
  
  if (!analyticsData.pageViews[page]) {
    analyticsData.pageViews[page] = 0
  }
  analyticsData.pageViews[page]++
  
  if (!analyticsData.dailyStats[today]) {
    analyticsData.dailyStats[today] = {
      visits: 0,
      uniqueVisitors: 0,
      pageViews: {},
      events: [],
      newVisitors: 0
    }
  }
  
  if (!analyticsData.dailyStats[today].pageViews[page]) {
    analyticsData.dailyStats[today].pageViews[page] = 0
  }
  analyticsData.dailyStats[today].pageViews[page]++
  
  const sessionIndex = analyticsData.sessions.findIndex(s => s.id === sessionId)
  if (sessionIndex !== -1) {
    analyticsData.sessions[sessionIndex].pageViews.push(pageView)
  }
  
  const event = createEvent('page_view', {
    page: page,
    title: title
  })
  analyticsData.events.push(event)
  analyticsData.dailyStats[today].events.push(event)
  
  if (sessionIndex !== -1) {
    analyticsData.sessions[sessionIndex].events.push(event)
  }
  
  saveAnalyticsData(analyticsData)
}

function trackEvent(eventType, data = {}) {
  const analyticsData = getAnalyticsData()
  const today = new Date().toISOString().split('T')[0]
  const sessionId = sessionStorage.getItem(defaultAnalyticsConfig.sessionKey)
  
  if (!analyticsData) return
  
  const event = createEvent(eventType, data)
  analyticsData.events.push(event)
  
  if (!analyticsData.dailyStats[today]) {
    analyticsData.dailyStats[today] = {
      visits: 0,
      uniqueVisitors: 0,
      pageViews: {},
      events: [],
      newVisitors: 0
    }
  }
  analyticsData.dailyStats[today].events.push(event)
  
  const sessionIndex = analyticsData.sessions.findIndex(s => s.id === sessionId)
  if (sessionIndex !== -1) {
    analyticsData.sessions[sessionIndex].events.push(event)
  }
  
  saveAnalyticsData(analyticsData)
}

function createEvent(eventType, data = {}) {
  return {
    id: generateEventId(),
    type: eventType,
    timestamp: new Date().toISOString(),
    data: data,
    sessionId: sessionStorage.getItem(defaultAnalyticsConfig.sessionKey),
    visitorId: getOrCreateVisitorId(),
    userAgent: navigator.userAgent,
    screenSize: `${window.innerWidth}x${window.innerHeight}`,
    referrer: document.referrer || 'direct'
  }
}

function getAnalyticsData() {
  const data = localStorage.getItem(defaultAnalyticsConfig.storageKey)
  return data ? JSON.parse(data) : null
}

function saveAnalyticsData(data) {
  localStorage.setItem(defaultAnalyticsConfig.storageKey, JSON.stringify(data))
}

function getOrCreateVisitorId() {
  let visitorId = localStorage.getItem('visitor_id')
  if (!visitorId) {
    visitorId = generateVisitorId()
    localStorage.setItem('visitor_id', visitorId)
  }
  return visitorId
}

function generateVisitorId() {
  return 'v_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
}

function generateSessionId() {
  return 's_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
}

function generateEventId() {
  return 'e_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
}

function getDailyStats(days = 7) {
  const analyticsData = getAnalyticsData()
  if (!analyticsData) return []
  
  const result = []
  const today = new Date()
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    
    const dayStats = analyticsData.dailyStats[dateStr] || {
      visits: 0,
      uniqueVisitors: 0,
      pageViews: {},
      events: [],
      newVisitors: 0
    }
    
    result.push({
      date: dateStr,
      visits: dayStats.visits,
      pageViews: Object.values(dayStats.pageViews).reduce((a, b) => a + b, 0),
      newVisitors: dayStats.newVisitors,
      events: dayStats.events.length
    })
  }
  
  return result
}

function getPageViewStats() {
  const analyticsData = getAnalyticsData()
  if (!analyticsData || !analyticsData.pageViews) return []
  
  return Object.entries(analyticsData.pageViews)
    .map(([page, count]) => ({ page, count }))
    .sort((a, b) => b.count - a.count)
}

function getEventStats() {
  const analyticsData = getAnalyticsData()
  if (!analyticsData || !analyticsData.events) return {}
  
  const stats = {}
  analyticsData.events.forEach(event => {
    if (!stats[event.type]) {
      stats[event.type] = 0
    }
    stats[event.type]++
  })
  
  return stats
}

function getTopPages(limit = 10) {
  const pageStats = getPageViewStats()
  return pageStats.slice(0, limit)
}

function getOverallStats() {
  const analyticsData = getAnalyticsData()
  if (!analyticsData) {
    return {
      totalVisits: 0,
      uniqueVisitors: 0,
      totalPageViews: 0,
      totalEvents: 0,
      totalSessions: 0
    }
  }
  
  const totalPageViews = Object.values(analyticsData.pageViews || {}).reduce((a, b) => a + b, 0)
  
  return {
    totalVisits: analyticsData.totalVisits || 0,
    uniqueVisitors: analyticsData.uniqueVisitors || 0,
    totalPageViews: totalPageViews,
    totalEvents: (analyticsData.events || []).length,
    totalSessions: (analyticsData.sessions || []).length
  }
}

export {
  defaultAnalyticsConfig,
  defaultEventTypes,
  initAnalytics,
  trackPageView,
  trackEvent,
  getAnalyticsData,
  saveAnalyticsData,
  getDailyStats,
  getPageViewStats,
  getEventStats,
  getTopPages,
  getOverallStats,
  getOrCreateVisitorId
}
