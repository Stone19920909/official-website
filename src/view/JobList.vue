<template>
  <div id="JobList">
    <div class="banner container-fuild text-center">工作机会</div>
    
    <div class="container">
      <div class="search-filter-section wow fadeInUp">
        <div class="search-box">
          <div class="input-group">
            <input
              type="text"
              class="form-control"
              placeholder="搜索职位名称、关键词..."
              v-model="searchKeyword"
              @keyup.enter="searchJobs"
            />
            <span class="input-group-btn">
              <button class="btn btn-primary" type="button" @click="searchJobs">
                <span class="glyphicon glyphicon-search"></span> 搜索
              </button>
            </span>
          </div>
        </div>
        
        <div class="filter-box">
          <div class="filter-item">
            <label>部门：</label>
            <select class="form-control" v-model="filters.department" @change="applyFilters">
              <option v-for="dept in departments" :key="dept" :value="dept">{{ dept }}</option>
            </select>
          </div>
          
          <div class="filter-item">
            <label>地点：</label>
            <select class="form-control" v-model="filters.location" @change="applyFilters">
              <option v-for="loc in locations" :key="loc" :value="loc">{{ loc }}</option>
            </select>
          </div>
          
          <div class="filter-item">
            <label>经验：</label>
            <select class="form-control" v-model="filters.experience" @change="applyFilters">
              <option v-for="exp in experiences" :key="exp" :value="exp">{{ exp }}</option>
            </select>
          </div>
          
          <div class="filter-item">
            <label>薪资：</label>
            <select class="form-control" v-model="filters.salary" @change="applyFilters">
              <option v-for="sal in salaryRanges" :key="sal" :value="sal">{{ sal }}</option>
            </select>
          </div>
          
          <div class="filter-item reset-btn">
            <button class="btn btn-default" @click="resetFilters">
              <span class="glyphicon glyphicon-refresh"></span> 重置
            </button>
          </div>
        </div>
      </div>
      
      <div class="results-info">
        <p>共找到 <strong>{{ filteredJobs.length }}</strong> 个职位</p>
        <div class="sort-options">
          <span>排序：</span>
          <select class="form-control" v-model="sortBy" @change="sortJobs">
            <option value="latest">最新发布</option>
            <option value="salary-high">薪资从高到低</option>
            <option value="salary-low">薪资从低到高</option>
            <option value="views">浏览量</option>
          </select>
        </div>
      </div>
      
      <div class="job-list">
        <div
          class="job-item wow slideInUp"
          v-for="(job, index) in sortedJobs"
          :key="job.id"
          :style="{ animationDelay: index * 0.1 + 's' }"
          @click="viewJobDetail(job.id)"
        >
          <div class="job-header">
            <div class="job-title">
              <h3>{{ job.title }}</h3>
              <span class="job-salary">{{ job.salary }}</span>
            </div>
            <div class="job-tags">
              <span class="tag" v-for="(tag, tagIndex) in job.tags" :key="tagIndex">
                {{ tag }}
              </span>
            </div>
          </div>
          
          <div class="job-info">
            <span class="info-item">
              <span class="glyphicon glyphicon-briefcase"></span>
              {{ job.department }}
            </span>
            <span class="info-item">
              <span class="glyphicon glyphicon-map-marker"></span>
              {{ job.location }}
            </span>
            <span class="info-item">
              <span class="glyphicon glyphicon-calendar"></span>
              {{ job.experience }}
            </span>
            <span class="info-item">
              <span class="glyphicon glyphicon-education"></span>
              {{ job.education }}
            </span>
            <span class="info-item">
              <span class="glyphicon glyphicon-time"></span>
              {{ job.jobType }}
            </span>
          </div>
          
          <div class="job-footer">
            <div class="company-info">
              <strong>{{ job.company.name }}</strong>
              <span class="company-detail">
                {{ job.company.industry }} | {{ job.company.size }}
              </span>
            </div>
            <div class="job-meta">
              <span class="publish-date">
                <span class="glyphicon glyphicon-calendar"></span>
                发布于 {{ job.publishDate }}
              </span>
              <span class="view-count">
                <span class="glyphicon glyphicon-eye-open"></span>
                {{ job.views }} 人浏览
              </span>
            </div>
          </div>
          
          <div class="apply-btn-wrapper">
            <button class="btn btn-primary apply-btn" @click.stop="goToApply(job.id)">
              <span class="glyphicon glyphicon-send"></span> 立即投递
            </button>
          </div>
        </div>
      </div>
      
      <div class="no-results" v-if="filteredJobs.length === 0">
        <div class="empty-state">
          <span class="glyphicon glyphicon-search"></span>
          <h3>暂无符合条件的职位</h3>
          <p>请尝试调整筛选条件或搜索关键词</p>
          <button class="btn btn-primary" @click="resetFilters">查看全部职位</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup name="JobList">
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import WOW from 'wow.js'
import { jobs, departments, locations, experiences, salaryRanges } from '@/data/jobs'
import { trackEvent, trackPageView } from '@/data/analytics'

const router = useRouter()

const searchKeyword = ref('')
const sortBy = ref('latest')

const filters = reactive({
  department: '全部',
  location: '全部',
  experience: '全部',
  salary: '全部'
})

const filteredJobs = ref([...jobs])
const sortedJobs = ref([...jobs])

function applyFilters() {
  let result = [...jobs]
  
  if (filters.department !== '全部') {
    result = result.filter(job => job.department === filters.department)
  }
  
  if (filters.location !== '全部') {
    result = result.filter(job => job.location === filters.location)
  }
  
  if (filters.experience !== '全部') {
    result = result.filter(job => job.experience === filters.experience)
  }
  
  if (filters.salary !== '全部') {
    result = result.filter(job => job.salary === filters.salary)
  }
  
  if (searchKeyword.value.trim()) {
    const keyword = searchKeyword.value.toLowerCase().trim()
    result = result.filter(job => 
      job.title.toLowerCase().includes(keyword) ||
      job.department.toLowerCase().includes(keyword) ||
      job.location.toLowerCase().includes(keyword) ||
      job.tags.some(tag => tag.toLowerCase().includes(keyword)) ||
      job.company.name.toLowerCase().includes(keyword)
    )
  }
  
  filteredJobs.value = result
  sortJobs()
  
  trackEvent('filter', {
    filters: { ...filters },
    keyword: searchKeyword.value,
    resultCount: result.length
  })
}

function searchJobs() {
  applyFilters()
  trackEvent('search', {
    keyword: searchKeyword.value,
    resultCount: filteredJobs.value.length
  })
}

function resetFilters() {
  searchKeyword.value = ''
  filters.department = '全部'
  filters.location = '全部'
  filters.experience = '全部'
  filters.salary = '全部'
  sortBy.value = 'latest'
  filteredJobs.value = [...jobs]
  sortedJobs.value = [...jobs]
}

function sortJobs() {
  let result = [...filteredJobs.value]
  
  switch (sortBy.value) {
    case 'latest':
      result.sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
      break
    case 'salary-high':
      result.sort((a, b) => {
        const aHigh = parseInt(a.salary.split('-')[1] || '0')
        const bHigh = parseInt(b.salary.split('-')[1] || '0')
        return bHigh - aHigh
      })
      break
    case 'salary-low':
      result.sort((a, b) => {
        const aLow = parseInt(a.salary.split('-')[0] || '0')
        const bLow = parseInt(b.salary.split('-')[0] || '0')
        return aLow - bLow
      })
      break
    case 'views':
      result.sort((a, b) => b.views - a.views)
      break
  }
  
  sortedJobs.value = result
}

function viewJobDetail(jobId) {
  router.push({
    name: 'jobDetail',
    params: { id: jobId }
  })
  trackEvent('job_view', { jobId })
}

function goToApply(jobId) {
  router.push({
    name: 'jobApply',
    params: { jobId: jobId }
  })
  trackEvent('apply_start', { jobId })
}

watch(sortBy, () => {
  sortJobs()
})

onMounted(() => {
  new WOW().init()
  trackPageView('/joblist', '职位列表')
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

.search-filter-section {
  margin: 30px 0;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.search-box {
  margin-bottom: 20px;
}

.search-box .input-group {
  max-width: 600px;
  margin: 0 auto;
}

.search-box .form-control {
  height: 45px;
  font-size: 16px;
}

.search-box .btn {
  height: 45px;
  padding: 0 30px;
}

.filter-box {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  align-items: center;
  justify-content: center;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-item label {
  margin: 0;
  font-weight: 500;
  color: #555;
  white-space: nowrap;
}

.filter-item .form-control {
  min-width: 120px;
}

.reset-btn .btn {
  background: #fff;
  border-color: #ccc;
}

.reset-btn .btn:hover {
  background: #f0f0f0;
}

.results-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 15px 0;
  border-bottom: 2px solid #e9ecef;
}

.results-info p {
  margin: 0;
  font-size: 16px;
  color: #666;
}

.results-info p strong {
  color: #1e73be;
  font-size: 18px;
}

.sort-options {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sort-options .form-control {
  width: auto;
  min-width: 150px;
}

.job-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 50px;
}

.job-item {
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.job-item:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
  border-color: #1e73be;
  transform: translateY(-2px);
}

.job-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 15px;
}

.job-title {
  display: flex;
  align-items: center;
  gap: 15px;
}

.job-title h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #333;
  transition: color 0.3s ease;
}

.job-item:hover .job-title h3 {
  color: #1e73be;
}

.job-salary {
  font-size: 18px;
  font-weight: 700;
  color: #ff6600;
  background: rgba(255, 102, 0, 0.1);
  padding: 4px 12px;
  border-radius: 4px;
}

.job-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.job-tags .tag {
  font-size: 12px;
  color: #1e73be;
  background: rgba(30, 115, 190, 0.1);
  padding: 3px 10px;
  border-radius: 4px;
}

.job-info {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px dashed #e9ecef;
}

.job-info .info-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  color: #666;
}

.job-info .info-item .glyphicon {
  color: #999;
}

.job-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-right: 100px;
}

.company-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.company-info strong {
  color: #333;
  font-size: 15px;
}

.company-detail {
  font-size: 13px;
  color: #888;
}

.job-meta {
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: #888;
}

.job-meta span {
  display: flex;
  align-items: center;
  gap: 5px;
}

.apply-btn-wrapper {
  position: absolute;
  right: 25px;
  bottom: 25px;
}

.apply-btn {
  padding: 8px 20px;
  font-size: 14px;
  transition: all 0.3s ease;
}

.apply-btn:hover {
  background: #155a94;
  border-color: #155a94;
}

.no-results {
  text-align: center;
  padding: 60px 20px;
}

.empty-state {
  max-width: 400px;
  margin: 0 auto;
}

.empty-state .glyphicon {
  font-size: 60px;
  color: #ccc;
  margin-bottom: 20px;
}

.empty-state h3 {
  color: #666;
  margin-bottom: 10px;
}

.empty-state p {
  color: #999;
  margin-bottom: 20px;
}

@media screen and (max-width: 768px) {
  .banner {
    font-size: 24px;
    height: 100px;
    line-height: 100px;
  }
  
  .search-filter-section {
    margin: 15px;
    padding: 15px;
  }
  
  .filter-box {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filter-item {
    width: 100%;
  }
  
  .filter-item .form-control {
    flex: 1;
  }
  
  .results-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
    padding: 15px;
  }
  
  .job-item {
    margin: 0 15px;
    padding: 15px;
  }
  
  .job-header {
    flex-direction: column;
    gap: 10px;
  }
  
  .job-title {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .job-info {
    gap: 10px;
  }
  
  .job-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    margin-right: 0;
    padding-bottom: 50px;
  }
  
  .job-meta {
    flex-direction: column;
    gap: 5px;
  }
  
  .apply-btn-wrapper {
    left: 15px;
    right: 15px;
  }
  
  .apply-btn {
    width: 100%;
  }
}
</style>
