<template>
  <div id="Analytics">
    <div class="banner container-fuild text-center">数据统计分析</div>
    
    <div class="container">
      <div class="breadcrumb-wrapper wow fadeIn">
        <ol class="breadcrumb">
          <li><router-link to="/">首页</router-link></li>
          <li class="active">数据统计分析</li>
        </ol>
      </div>
      
      <div class="overview-section wow fadeInUp">
        <h3 class="section-title">
          <span class="glyphicon glyphicon-dashboard"></span> 数据概览
        </h3>
        <div class="overview-cards">
          <div class="overview-card">
            <div class="card-icon visits">
              <span class="glyphicon glyphicon-eye-open"></span>
            </div>
            <div class="card-content">
              <div class="card-value">{{ overallStats.totalVisits }}</div>
              <div class="card-label">总访问量</div>
            </div>
          </div>
          
          <div class="overview-card">
            <div class="card-icon visitors">
              <span class="glyphicon glyphicon-user"></span>
            </div>
            <div class="card-content">
              <div class="card-value">{{ overallStats.uniqueVisitors }}</div>
              <div class="card-label">独立访客</div>
            </div>
          </div>
          
          <div class="overview-card">
            <div class="card-icon pageviews">
              <span class="glyphicon glyphicon-file"></span>
            </div>
            <div class="card-content">
              <div class="card-value">{{ overallStats.totalPageViews }}</div>
              <div class="card-label">页面浏览量</div>
            </div>
          </div>
          
          <div class="overview-card">
            <div class="card-icon events">
              <span class="glyphicon glyphicon-tasks"></span>
            </div>
            <div class="card-content">
              <div class="card-value">{{ overallStats.totalEvents }}</div>
              <div class="card-label">用户事件</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="chart-section wow fadeInUp" style="animationDelay: 0.1s">
        <h3 class="section-title">
          <span class="glyphicon glyphicon-stats"></span> 访问趋势（近7天）
        </h3>
        <div class="chart-container">
          <div class="line-chart">
            <div class="chart-header">
              <div class="chart-legend">
                <span class="legend-item visits">
                  <span class="legend-dot"></span> 访问量
                </span>
                <span class="legend-item pageviews">
                  <span class="legend-dot"></span> 页面浏览量
                </span>
                <span class="legend-item newvisitors">
                  <span class="legend-dot"></span> 新访客
                </span>
              </div>
            </div>
            <div class="chart-body">
              <div class="chart-bars">
                <div
                  class="chart-bar"
                  v-for="(day, index) in dailyStats"
                  :key="day.date"
                  :style="{ animationDelay: index * 0.05 + 's' }"
                >
                  <div class="bar-values">
                    <div class="bar-group">
                      <div
                        class="bar visits-bar"
                        :style="{ height: getBarHeight(day.visits, 'visits') + '%' }"
                      >
                        <span class="bar-label">{{ day.visits }}</span>
                      </div>
                    </div>
                    <div class="bar-group">
                      <div
                        class="bar pageviews-bar"
                        :style="{ height: getBarHeight(day.pageViews, 'pageViews') + '%' }"
                      >
                        <span class="bar-label">{{ day.pageViews }}</span>
                      </div>
                    </div>
                    <div class="bar-group">
                      <div
                        class="bar newvisitors-bar"
                        :style="{ height: getBarHeight(day.newVisitors, 'newVisitors') + '%' }"
                      >
                        <span class="bar-label">{{ day.newVisitors }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="bar-date">{{ formatDate(day.date) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="pages-section wow fadeInUp" style="animationDelay: 0.2s">
        <h3 class="section-title">
          <span class="glyphicon glyphicon-list-alt"></span> 热门页面
        </h3>
        <div class="pages-container">
          <div class="pages-table">
            <div class="table-header">
              <div class="col-rank">排名</div>
              <div class="col-page">页面</div>
              <div class="col-views">浏览量</div>
              <div class="col-bar">占比</div>
            </div>
            <div class="table-body">
              <div
                class="table-row"
                v-for="(page, index) in topPages"
                :key="page.page"
              >
                <div class="col-rank">
                  <span
                    class="rank-badge"
                    :class="'rank-' + (index + 1)"
                  >
                    {{ index + 1 }}
                  </span>
                </div>
                <div class="col-page">
                  <span class="page-path">{{ getPageName(page.page) }}</span>
                </div>
                <div class="col-views">
                  <strong>{{ page.count }}</strong>
                </div>
                <div class="col-bar">
                  <div class="progress-bar">
                    <div
                      class="progress-fill"
                      :style="{ width: getPagePercentage(page.count) + '%' }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="events-section wow fadeInUp" style="animationDelay: 0.3s">
        <h3 class="section-title">
          <span class="glyphicon glyphicon-fire"></span> 用户行为分析
        </h3>
        <div class="events-container">
          <div class="events-pie">
            <div class="pie-title">事件类型分布</div>
            <div class="pie-display">
              <div class="pie-circle" :style="getPieStyle()">
                <div class="pie-center">
                  <div class="pie-total">{{ eventStatsTotal }}</div>
                  <div class="pie-label">总事件</div>
                </div>
              </div>
            </div>
            <div class="pie-legend">
              <div
                class="legend-row"
                v-for="(eventType, index) in eventTypesArray"
                :key="eventType.type"
              >
                <span class="legend-color" :style="{ background: getEventColor(eventType.type) }"></span>
                <span class="legend-name">{{ getEventTypeName(eventType.type) }}</span>
                <span class="legend-count">{{ eventType.count }}</span>
                <span class="legend-percent">{{ getEventPercent(eventType.count) }}%</span>
              </div>
            </div>
          </div>
          
          <div class="events-list">
            <div class="list-title">
              <span>最近事件记录</span>
              <button class="btn btn-sm btn-default" @click="clearEvents">
                <span class="glyphicon glyphicon-trash"></span> 清空记录
              </button>
            </div>
            <div class="list-body">
              <div
                class="event-item"
                v-for="(event, index) in recentEvents"
                :key="event.id"
              >
                <div class="event-icon" :style="{ background: getEventColor(event.type) }">
                  <span class="glyphicon" :class="getEventIcon(event.type)"></span>
                </div>
                <div class="event-info">
                  <div class="event-type">{{ getEventTypeName(event.type) }}</div>
                  <div class="event-detail">{{ getEventDetail(event) }}</div>
                </div>
                <div class="event-time">{{ formatTime(event.timestamp) }}</div>
              </div>
              <div class="no-events" v-if="recentEvents.length === 0">
                <span class="glyphicon glyphicon-info-sign"></span>
                <p>暂无事件记录</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="applications-section wow fadeInUp" style="animationDelay: 0.4s">
        <h3 class="section-title">
          <span class="glyphicon glyphicon-envelope"></span> 简历投递记录
        </h3>
        <div class="applications-container">
          <div class="applications-summary">
            <div class="summary-item">
              <div class="summary-value">{{ applications.length }}</div>
              <div class="summary-label">总投递数</div>
            </div>
            <div class="summary-item">
              <div class="summary-value">{{ pendingCount }}</div>
              <div class="summary-label">待处理</div>
            </div>
            <div class="summary-item">
              <div class="summary-value">{{ processedCount }}</div>
              <div class="summary-label">已处理</div>
            </div>
          </div>
          
          <div class="applications-list" v-if="applications.length > 0">
            <div
              class="application-card"
              v-for="(app, index) in applications"
              :key="app.id"
            >
              <div class="app-header">
                <div class="app-title">
                  <span class="glyphicon glyphicon-user"></span>
                  <strong>{{ app.name }}</strong>
                  <span class="app-job" v-if="app.jobTitle">- {{ app.jobTitle }}</span>
                </div>
                <div class="app-status" :class="app.status === '待处理' ? 'pending' : 'processed'">
                  {{ app.status }}
                </div>
              </div>
              <div class="app-body">
                <div class="app-info-row">
                  <span class="info-label">
                    <span class="glyphicon glyphicon-phone"></span>
                    电话：
                  </span>
                  <span class="info-value">{{ app.phone }}</span>
                </div>
                <div class="app-info-row">
                  <span class="info-label">
                    <span class="glyphicon glyphicon-envelope"></span>
                    邮箱：
                  </span>
                  <span class="info-value">{{ app.email }}</span>
                </div>
                <div class="app-info-row">
                  <span class="info-label">
                    <span class="glyphicon glyphicon-education"></span>
                    学历：
                  </span>
                  <span class="info-value">{{ app.education }}</span>
                  <span class="info-separator">|</span>
                  <span class="info-label">工作年限：</span>
                  <span class="info-value">{{ app.experience || '未填写' }}</span>
                </div>
                <div class="app-info-row" v-if="app.resumeFileName">
                  <span class="info-label">
                    <span class="glyphicon glyphicon-file"></span>
                    简历：
                  </span>
                  <span class="info-value">{{ app.resumeFileName }}</span>
                </div>
              </div>
              <div class="app-footer">
                <span class="app-time">
                  <span class="glyphicon glyphicon-time"></span>
                  投递时间：{{ formatDateTime(app.submittedAt) }}
                </span>
                <button
                  class="btn btn-sm btn-primary"
                  @click="updateApplicationStatus(app.id)"
                  v-if="app.status === '待处理'"
                >
                  <span class="glyphicon glyphicon-ok"></span> 标记已处理
                </button>
              </div>
            </div>
          </div>
          
          <div class="no-applications" v-else>
            <span class="glyphicon glyphicon-inbox"></span>
            <h4>暂无简历投递记录</h4>
            <p>当有用户投递简历后，记录将显示在这里</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup name="Analytics">
import { ref, reactive, computed, onMounted } from 'vue'
import WOW from 'wow.js'
import {
  getOverallStats,
  getDailyStats,
  getTopPages,
  getEventStats,
  getAnalyticsData,
  saveAnalyticsData,
  trackPageView,
  trackEvent
} from '@/data/analytics'

const overallStats = ref({
  totalVisits: 0,
  uniqueVisitors: 0,
  totalPageViews: 0,
  totalEvents: 0
})

const dailyStats = ref([])
const topPages = ref([])
const eventStats = ref({})
const recentEvents = ref([])
const applications = ref([])

const pendingCount = computed(() => {
  return applications.value.filter(a => a.status === '待处理').length
})

const processedCount = computed(() => {
  return applications.value.filter(a => a.status === '已处理').length
})

const eventTypesArray = computed(() => {
  const result = []
  for (const [type, count] of Object.entries(eventStats.value)) {
    result.push({ type, count })
  }
  return result.sort((a, b) => b.count - a.count)
})

const eventStatsTotal = computed(() => {
  return Object.values(eventStats.value).reduce((a, b) => a + b, 0)
})

const maxBarValues = computed(() => {
  const values = {
    visits: 1,
    pageViews: 1,
    newVisitors: 1
  }
  
  dailyStats.value.forEach(day => {
    if (day.visits > values.visits) values.visits = day.visits
    if (day.pageViews > values.pageViews) values.pageViews = day.pageViews
    if (day.newVisitors > values.newVisitors) values.newVisitors = day.newVisitors
  })
  
  return values
})

function getBarHeight(value, type) {
  const max = maxBarValues.value[type] || 1
  return Math.max((value / max) * 80, value > 0 ? 10 : 0)
}

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return `${date.getMonth() + 1}/${date.getDate()}`
}

function formatTime(timestamp) {
  const date = new Date(timestamp)
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  return `${hours}:${minutes}`
}

function formatDateTime(timestamp) {
  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}`
}

function getPageName(page) {
  const pageNames = {
    '/': '首页',
    '/home': '首页',
    '/software': '软件产品',
    '/software/smartTown': '智能小镇管理系统',
    '/software/bigData': '大数据管理系统',
    '/service': '相关服务',
    '/servicedetail': '服务详情',
    '/newsinformation': '新闻动态',
    '/companyintroduction': '公司介绍',
    '/jobchance': '工作机会',
    '/joblist': '职位列表',
    '/contactus': '联系我们',
    '/apply': '简历投递',
    '/analytics': '数据统计分析'
  }
  
  if (page.startsWith('/jobdetail/')) return '职位详情'
  if (page.startsWith('/jobapply/')) return '简历投递'
  
  return pageNames[page] || page
}

function getPagePercentage(count) {
  const total = topPages.value.reduce((sum, p) => sum + p.count, 0)
  return total > 0 ? Math.round((count / total) * 100) : 0
}

const eventColors = {
  page_view: '#1e73be',
  click: '#5cb85c',
  form_submit: '#f0ad4e',
  search: '#5bc0de',
  filter: '#9632b8',
  job_view: '#ff6600',
  apply_job: '#d9534f',
  download: '#795548',
  scroll: '#607d8b',
  hover: '#9e9e9e',
  file_upload: '#009688',
  apply_success: '#4caf50',
  apply_from_detail: '#ff9800',
  back_to_list: '#673ab7',
  page_enter: '#e91e63'
}

const eventIcons = {
  page_view: 'glyphicon-eye-open',
  click: 'glyphicon-hand-up',
  form_submit: 'glyphicon-ok',
  search: 'glyphicon-search',
  filter: 'glyphicon-filter',
  job_view: 'glyphicon-briefcase',
  apply_job: 'glyphicon-send',
  download: 'glyphicon-download',
  scroll: 'glyphicon-chevron-down',
  hover: 'glyphicon-move',
  file_upload: 'glyphicon-cloud-upload',
  apply_success: 'glyphicon-ok-circle',
  apply_from_detail: 'glyphicon-send',
  back_to_list: 'glyphicon-arrow-left',
  page_enter: 'glyphicon-log-in'
}

const eventNames = {
  page_view: '页面浏览',
  click: '点击事件',
  form_submit: '表单提交',
  search: '搜索',
  filter: '筛选',
  job_view: '职位浏览',
  apply_job: '申请职位',
  download: '下载',
  scroll: '滚动',
  hover: '悬停',
  file_upload: '文件上传',
  apply_success: '投递成功',
  apply_from_detail: '详情页投递',
  back_to_list: '返回列表',
  page_enter: '进入页面'
}

function getEventColor(type) {
  return eventColors[type] || '#999'
}

function getEventIcon(type) {
  return eventIcons[type] || 'glyphicon-info-sign'
}

function getEventTypeName(type) {
  return eventNames[type] || type
}

function getEventDetail(event) {
  const data = event.data || {}
  
  if (event.type === 'search') {
    return `关键词: ${data.keyword || '无'}`
  }
  if (event.type === 'job_view' || event.type === 'apply_from_detail') {
    return `职位ID: ${data.jobId || '未知'}`
  }
  if (event.type === 'apply_success') {
    return `职位: ${data.jobTitle || '未知'}`
  }
  if (event.type === 'filter') {
    return `筛选条件已应用`
  }
  if (event.type === 'page_view') {
    return `页面: ${data.page || '未知'}`
  }
  if (event.type === 'file_upload') {
    return `文件名: ${data.fileName || '未知'}`
  }
  
  return data.page || data.keyword || '详情'
}

function getEventPercent(count) {
  const total = eventStatsTotal.value
  return total > 0 ? Math.round((count / total) * 100) : 0
}

function getPieStyle() {
  const colors = []
  const types = eventTypesArray.value.slice(0, 6)
  
  if (types.length === 0) {
    return { background: '#e0e0e0' }
  }
  
  let currentAngle = 0
  const gradients = []
  
  types.forEach((item, index) => {
    const percent = (item.count / eventStatsTotal.value) * 100
    const startAngle = currentAngle
    const endAngle = currentAngle + (percent / 100) * 360
    currentAngle = endAngle
  })
  
  if (types.length === 1) {
    return { background: getEventColor(types[0].type) }
  }
  
  return {
    background: 'conic-gradient(' + 
      types.map((item, index) => {
        const color = getEventColor(item.type)
        const percent = (item.count / eventStatsTotal.value) * 100
        const start = types.slice(0, index).reduce((sum, t) => sum + (t.count / eventStatsTotal.value) * 100, 0)
        const end = start + percent
        return `${color} ${start}% ${end}%`
      }).join(', ') +
    ')'
  }
}

function clearEvents() {
  const analyticsData = getAnalyticsData()
  if (analyticsData) {
    analyticsData.events = []
    Object.keys(analyticsData.dailyStats).forEach(date => {
      analyticsData.dailyStats[date].events = []
    })
    saveAnalyticsData(analyticsData)
    refreshData()
  }
  trackEvent('clear_events', {})
}

function updateApplicationStatus(id) {
  const apps = JSON.parse(localStorage.getItem('job_applications') || '[]')
  const index = apps.findIndex(a => a.id === id)
  if (index !== -1) {
    apps[index].status = '已处理'
    localStorage.setItem('job_applications', JSON.stringify(apps))
    loadApplications()
  }
}

function refreshData() {
  overallStats.value = getOverallStats()
  dailyStats.value = getDailyStats(7)
  topPages.value = getTopPages(10)
  eventStats.value = getEventStats()
  
  const analyticsData = getAnalyticsData()
  if (analyticsData && analyticsData.events) {
    recentEvents.value = [...analyticsData.events]
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 20)
  }
}

function loadApplications() {
  applications.value = JSON.parse(localStorage.getItem('job_applications') || '[]')
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
}

onMounted(() => {
  new WOW().init()
  refreshData()
  loadApplications()
  trackPageView('/analytics', '数据统计分析')
  trackEvent('analytics_view', {})
})
</script>

<style scoped>
.banner {
  color: #fff;
  font-size: 30px;
  height: 150px;
  line-height: 150px;
  background-image: url('@/assets/img/banner_2.jpg');
  background-repeat: no-repeat;
  background-size: cover;
  background-attachment: scroll;
  background-position: center center;
}

.breadcrumb-wrapper {
  margin: 20px 0;
}

.breadcrumb {
  background: transparent;
  padding: 0;
  margin: 0;
}

.breadcrumb a {
  color: #1e73be;
}

.breadcrumb .active {
  color: #666;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e9ecef;
}

.section-title .glyphicon {
  margin-right: 8px;
  color: #1e73be;
}

.overview-section,
.chart-section,
.pages-section,
.events-section,
.applications-section {
  margin-bottom: 40px;
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.overview-card {
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.overview-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.card-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-icon .glyphicon {
  font-size: 28px;
  color: #fff;
}

.card-icon.visits {
  background: linear-gradient(135deg, #1e73be, #2980b9);
}

.card-icon.visitors {
  background: linear-gradient(135deg, #5cb85c, #27ae60);
}

.card-icon.pageviews {
  background: linear-gradient(135deg, #f0ad4e, #e67e22);
}

.card-icon.events {
  background: linear-gradient(135deg, #9632b8, #8e44ad);
}

.card-content {
  flex: 1;
}

.card-value {
  font-size: 32px;
  font-weight: 700;
  color: #333;
}

.card-label {
  font-size: 14px;
  color: #888;
  margin-top: 5px;
}

.chart-container {
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.chart-header {
  margin-bottom: 20px;
}

.chart-legend {
  display: flex;
  gap: 25px;
  justify-content: center;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #666;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.legend-item.visits .legend-dot {
  background: #1e73be;
}

.legend-item.pageviews .legend-dot {
  background: #f0ad4e;
}

.legend-item.newvisitors .legend-dot {
  background: #5cb85c;
}

.chart-bars {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 200px;
  padding: 20px 0;
}

.chart-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  animation: slideUp 0.5s ease forwards;
  opacity: 0;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.bar-values {
  display: flex;
  gap: 8px;
  align-items: flex-end;
  height: 160px;
  margin-bottom: 10px;
}

.bar-group {
  display: flex;
  align-items: flex-end;
  height: 100%;
}

.bar {
  width: 20px;
  border-radius: 4px 4px 0 0;
  position: relative;
  transition: height 0.5s ease;
  min-height: 5px;
}

.bar-label {
  position: absolute;
  top: -22px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11px;
  color: #666;
  white-space: nowrap;
}

.visits-bar {
  background: #1e73be;
}

.pageviews-bar {
  background: #f0ad4e;
}

.newvisitors-bar {
  background: #5cb85c;
}

.bar-date {
  font-size: 12px;
  color: #888;
}

.pages-container {
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.pages-table {
  width: 100%;
}

.table-header {
  display: flex;
  background: #f8f9fa;
  padding: 15px 20px;
  font-weight: 600;
  color: #555;
  border-bottom: 1px solid #e9ecef;
}

.col-rank {
  width: 60px;
}

.col-page {
  flex: 2;
}

.col-views {
  width: 100px;
  text-align: center;
}

.col-bar {
  flex: 1;
  padding-left: 20px;
}

.table-body {
  max-height: 300px;
  overflow-y: auto;
}

.table-row {
  display: flex;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.3s ease;
}

.table-row:hover {
  background: #fafafa;
}

.table-row:last-child {
  border-bottom: none;
}

.rank-badge {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  background: #e9ecef;
  color: #666;
}

.rank-1 {
  background: linear-gradient(135deg, #f0ad4e, #e67e22);
  color: #fff;
}

.rank-2 {
  background: linear-gradient(135deg, #95a5a6, #7f8c8d);
  color: #fff;
}

.rank-3 {
  background: linear-gradient(135deg, #e67e22, #d35400);
  color: #fff;
}

.page-path {
  font-size: 14px;
  color: #333;
}

.col-views strong {
  color: #1e73be;
  font-size: 16px;
}

.progress-bar {
  height: 8px;
  background: #e9ecef;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #1e73be, #2980b9);
  border-radius: 4px;
  transition: width 0.5s ease;
}

.events-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.events-pie,
.events-list {
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.pie-title,
.list-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e9ecef;
}

.list-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pie-display {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.pie-circle {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  position: relative;
  box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.1);
}

.pie-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100px;
  height: 100px;
  background: #fff;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.pie-total {
  font-size: 28px;
  font-weight: 700;
  color: #333;
}

.pie-label {
  font-size: 12px;
  color: #888;
}

.pie-legend {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.legend-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 3px;
}

.legend-name {
  flex: 1;
  font-size: 13px;
  color: #555;
}

.legend-count {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  min-width: 30px;
  text-align: right;
}

.legend-percent {
  font-size: 12px;
  color: #888;
  min-width: 40px;
  text-align: right;
}

.list-body {
  max-height: 350px;
  overflow-y: auto;
}

.event-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.event-item:last-child {
  border-bottom: none;
}

.event-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.event-icon .glyphicon {
  color: #fff;
  font-size: 16px;
}

.event-info {
  flex: 1;
}

.event-type {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.event-detail {
  font-size: 12px;
  color: #888;
  margin-top: 3px;
}

.event-time {
  font-size: 12px;
  color: #999;
  flex-shrink: 0;
}

.no-events,
.no-applications {
  text-align: center;
  padding: 40px 20px;
  color: #999;
}

.no-events .glyphicon,
.no-applications .glyphicon {
  font-size: 40px;
  color: #ccc;
  margin-bottom: 15px;
}

.no-events p,
.no-applications p {
  margin: 0;
}

.applications-container {
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.applications-summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: #f8f9fa;
  padding: 20px;
  border-bottom: 1px solid #e9ecef;
}

.summary-item {
  text-align: center;
}

.summary-value {
  font-size: 28px;
  font-weight: 700;
  color: #1e73be;
}

.summary-label {
  font-size: 13px;
  color: #888;
  margin-top: 5px;
}

.applications-list {
  max-height: 400px;
  overflow-y: auto;
}

.application-card {
  padding: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.application-card:last-child {
  border-bottom: none;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.app-title {
  font-size: 15px;
}

.app-title .glyphicon {
  margin-right: 8px;
  color: #1e73be;
}

.app-title strong {
  color: #333;
}

.app-job {
  color: #666;
  font-weight: normal;
}

.app-status {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.app-status.pending {
  background: rgba(240, 173, 78, 0.1);
  color: #f0ad4e;
}

.app-status.processed {
  background: rgba(92, 184, 92, 0.1);
  color: #5cb85c;
}

.app-body {
  background: #fafafa;
  padding: 12px 15px;
  border-radius: 6px;
  margin-bottom: 12px;
}

.app-info-row {
  font-size: 13px;
  margin-bottom: 6px;
}

.app-info-row:last-child {
  margin-bottom: 0;
}

.info-label {
  color: #888;
}

.info-value {
  color: #333;
  font-weight: 500;
}

.info-separator {
  color: #ddd;
  margin: 0 8px;
}

.app-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.app-time {
  font-size: 12px;
  color: #999;
}

.app-time .glyphicon {
  margin-right: 5px;
}

@media screen and (max-width: 996px) {
  .overview-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .events-container {
    grid-template-columns: 1fr;
  }
}

@media screen and (max-width: 768px) {
  .banner {
    font-size: 24px;
    height: 100px;
    line-height: 100px;
  }
  
  .breadcrumb-wrapper {
    padding: 0 15px;
  }
  
  .overview-section,
  .chart-section,
  .pages-section,
  .events-section,
  .applications-section {
    padding: 0 15px;
  }
  
  .overview-cards {
    grid-template-columns: 1fr;
  }
  
  .bar-values {
    gap: 4px;
  }
  
  .bar {
    width: 12px;
  }
  
  .table-header {
    padding: 10px 15px;
  }
  
  .col-bar {
    display: none;
  }
  
  .table-row {
    padding: 10px 15px;
  }
  
  .applications-summary {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .app-body {
    padding: 10px;
  }
  
  .app-info-row {
    display: flex;
    flex-wrap: wrap;
  }
  
  .app-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .app-footer .btn {
    width: 100%;
  }
}
</style>
