<template>
  <div id="JobDetail">
    <div class="banner container-fuild text-center">职位详情</div>
    
    <div class="container">
      <div class="breadcrumb-wrapper wow fadeIn">
        <ol class="breadcrumb">
          <li><router-link to="/">首页</router-link></li>
          <li><router-link to="/joblist">工作机会</router-link></li>
          <li class="active">{{ job ? job.title : '职位详情' }}</li>
        </ol>
      </div>
      
      <div v-if="job" class="job-detail-container">
        <div class="job-header-section wow fadeInUp">
          <div class="job-main-info">
            <div class="title-row">
              <h1 class="job-title">{{ job.title }}</h1>
              <span class="job-salary">{{ job.salary }}</span>
            </div>
            
            <div class="job-tags">
              <span class="tag" v-for="(tag, index) in job.tags" :key="index">
                {{ tag }}
              </span>
            </div>
            
            <div class="job-meta">
              <div class="meta-item">
                <span class="glyphicon glyphicon-briefcase"></span>
                <span class="label">部门：</span>
                <span class="value">{{ job.department }}</span>
              </div>
              <div class="meta-item">
                <span class="glyphicon glyphicon-map-marker"></span>
                <span class="label">工作地点：</span>
                <span class="value">{{ job.location }}</span>
              </div>
              <div class="meta-item">
                <span class="glyphicon glyphicon-calendar"></span>
                <span class="label">经验要求：</span>
                <span class="value">{{ job.experience }}</span>
              </div>
              <div class="meta-item">
                <span class="glyphicon glyphicon-education"></span>
                <span class="label">学历要求：</span>
                <span class="value">{{ job.education }}</span>
              </div>
              <div class="meta-item">
                <span class="glyphicon glyphicon-time"></span>
                <span class="label">工作类型：</span>
                <span class="value">{{ job.jobType }}</span>
              </div>
              <div class="meta-item">
                <span class="glyphicon glyphicon-calendar"></span>
                <span class="label">发布日期：</span>
                <span class="value">{{ job.publishDate }}</span>
              </div>
            </div>
          </div>
          
          <div class="action-buttons">
            <button class="btn btn-primary btn-lg apply-btn" @click="goToApply">
              <span class="glyphicon glyphicon-send"></span> 立即投递
            </button>
            <button class="btn btn-default btn-lg" @click="goBack">
              <span class="glyphicon glyphicon-arrow-left"></span> 返回列表
            </button>
          </div>
        </div>
        
        <div class="job-content-section">
          <div class="content-card wow fadeInUp">
            <div class="card-header">
              <h3><span class="glyphicon glyphicon-tasks"></span> 岗位职责</h3>
            </div>
            <div class="card-body">
              <ul class="responsibilities-list">
                <li v-for="(item, index) in job.description.responsibilities" :key="index">
                  <span class="item-number">{{ index + 1 }}</span>
                  <span class="item-text">{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div class="content-card wow fadeInUp" style="animationDelay: 0.1s">
            <div class="card-header">
              <h3><span class="glyphicon glyphicon-ok-circle"></span> 任职要求</h3>
            </div>
            <div class="card-body">
              <ul class="requirements-list">
                <li v-for="(item, index) in job.description.requirements" :key="index">
                  <span class="glyphicon glyphicon-check"></span>
                  <span class="item-text">{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div class="content-card wow fadeInUp" style="animationDelay: 0.2s">
            <div class="card-header">
              <h3><span class="glyphicon glyphicon-building"></span> 公司介绍</h3>
            </div>
            <div class="card-body company-info-card">
              <div class="company-detail">
                <div class="company-name">
                  <strong>{{ job.company.name }}</strong>
                </div>
                <div class="company-stats">
                  <span class="stat-item">
                    <span class="glyphicon glyphicon-globe"></span>
                    {{ job.company.industry }}
                  </span>
                  <span class="stat-item">
                    <span class="glyphicon glyphicon-user"></span>
                    {{ job.company.size }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="job-footer-section wow fadeInUp">
          <div class="footer-info">
            <span class="view-info">
              <span class="glyphicon glyphicon-eye-open"></span>
              已有 <strong>{{ job.views }}</strong> 人浏览
            </span>
            <span class="share-info">
              <span class="glyphicon glyphicon-share-alt"></span>
              分享到：
              <span class="share-icon weixin" title="微信">
                <span class="glyphicon glyphicon-comment"></span>
              </span>
              <span class="share-icon weibo" title="微博">
                <span class="glyphicon glyphicon-thumbs-up"></span>
              </span>
              <span class="share-icon qq" title="QQ">
                <span class="glyphicon glyphicon-asterisk"></span>
              </span>
            </span>
          </div>
          <div class="footer-actions">
            <button class="btn btn-primary btn-lg apply-btn" @click="goToApply">
              <span class="glyphicon glyphicon-send"></span> 立即投递简历
            </button>
          </div>
        </div>
      </div>
      
      <div v-else class="not-found">
        <div class="empty-state">
          <span class="glyphicon glyphicon-exclamation-sign"></span>
          <h3>职位不存在</h3>
          <p>您访问的职位可能已被删除或不存在</p>
          <router-link to="/joblist" class="btn btn-primary">
            <span class="glyphicon glyphicon-list"></span> 查看职位列表
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup name="JobDetail">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import WOW from 'wow.js'
import { jobs } from '@/data/jobs'
import { trackEvent, trackPageView } from '@/data/analytics'

const route = useRoute()
const router = useRouter()

const job = ref(null)

onMounted(() => {
  new WOW().init()
  
  const jobId = parseInt(route.params.id)
  job.value = jobs.find(j => j.id === jobId) || null
  
  if (job.value) {
    trackPageView(`/job/${jobId}`, `职位详情 - ${job.value.title}`)
    trackEvent('job_detail_view', {
      jobId: jobId,
      jobTitle: job.value.title,
      department: job.value.department,
      location: job.value.location
    })
  }
})

function goToApply() {
  if (job.value) {
    router.push({
      name: 'jobApply',
      params: { jobId: job.value.id }
    })
    trackEvent('apply_from_detail', {
      jobId: job.value.id,
      jobTitle: job.value.title
    })
  }
}

function goBack() {
  router.push('/joblist')
  trackEvent('back_to_list', { from: 'job_detail' })
}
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

.job-detail-container {
  margin-bottom: 50px;
}

.job-header-section {
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 30px;
}

.job-main-info {
  flex: 1;
}

.title-row {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 15px;
}

.job-title {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.job-salary {
  font-size: 24px;
  font-weight: 700;
  color: #ff6600;
  background: rgba(255, 102, 0, 0.1);
  padding: 8px 20px;
  border-radius: 6px;
}

.job-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.job-tags .tag {
  font-size: 14px;
  color: #1e73be;
  background: rgba(30, 115, 190, 0.1);
  padding: 6px 15px;
  border-radius: 4px;
  border: 1px solid rgba(30, 115, 190, 0.2);
}

.job-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
}

.meta-item .glyphicon {
  color: #999;
}

.meta-item .label {
  color: #888;
  font-weight: normal;
}

.meta-item .value {
  color: #333;
  font-weight: 500;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 15px;
  min-width: 160px;
}

.action-buttons .btn {
  width: 100%;
  padding: 12px 20px;
}

.apply-btn {
  background: #1e73be;
  border-color: #1e73be;
  transition: all 0.3s ease;
}

.apply-btn:hover {
  background: #155a94;
  border-color: #155a94;
}

.job-content-section {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.content-card {
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.card-header {
  background: #f8f9fa;
  padding: 15px 25px;
  border-bottom: 1px solid #e9ecef;
}

.card-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.card-header h3 .glyphicon {
  margin-right: 10px;
  color: #1e73be;
}

.card-body {
  padding: 25px;
}

.responsibilities-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.responsibilities-list li {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 12px 0;
  border-bottom: 1px dashed #e9ecef;
}

.responsibilities-list li:last-child {
  border-bottom: none;
}

.item-number {
  width: 28px;
  height: 28px;
  background: #1e73be;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  flex-shrink: 0;
}

.item-text {
  flex: 1;
  font-size: 15px;
  line-height: 1.8;
  color: #555;
}

.requirements-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.requirements-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 0;
}

.requirements-list li .glyphicon {
  color: #5cb85c;
  margin-top: 4px;
  flex-shrink: 0;
}

.company-info-card {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 25px;
}

.company-detail {
  text-align: center;
}

.company-name {
  margin-bottom: 15px;
}

.company-name strong {
  font-size: 20px;
  color: #333;
}

.company-stats {
  display: flex;
  justify-content: center;
  gap: 40px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  color: #666;
}

.stat-item .glyphicon {
  color: #1e73be;
}

.job-footer-section {
  margin-top: 30px;
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 25px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.footer-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.view-info {
  font-size: 14px;
  color: #888;
}

.view-info strong {
  color: #1e73be;
  font-size: 16px;
}

.share-info {
  font-size: 14px;
  color: #888;
  display: flex;
  align-items: center;
  gap: 10px;
}

.share-icon {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.share-icon.weixin {
  background: #07c160;
  color: #fff;
}

.share-icon.weibo {
  background: #e6162d;
  color: #fff;
}

.share-icon.qq {
  background: #12b7f5;
  color: #fff;
}

.share-icon:hover {
  transform: scale(1.1);
}

.not-found {
  text-align: center;
  padding: 80px 20px;
}

.not-found .empty-state {
  max-width: 400px;
  margin: 0 auto;
}

.not-found .glyphicon {
  font-size: 60px;
  color: #f0ad4e;
  margin-bottom: 20px;
}

.not-found h3 {
  color: #666;
  margin-bottom: 10px;
}

.not-found p {
  color: #999;
  margin-bottom: 20px;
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
  
  .job-header-section {
    flex-direction: column;
    padding: 20px;
    margin: 0 15px 20px;
  }
  
  .title-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .job-title {
    font-size: 22px;
  }
  
  .job-salary {
    font-size: 20px;
    padding: 6px 15px;
  }
  
  .job-meta {
    flex-direction: column;
    gap: 10px;
  }
  
  .action-buttons {
    width: 100%;
    flex-direction: row;
  }
  
  .action-buttons .btn {
    flex: 1;
  }
  
  .content-card {
    margin: 0 15px;
  }
  
  .card-header {
    padding: 12px 20px;
  }
  
  .card-body {
    padding: 20px;
  }
  
  .company-stats {
    flex-direction: column;
    gap: 15px;
  }
  
  .job-footer-section {
    margin: 20px 15px;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
  }
  
  .footer-info {
    align-items: center;
    text-align: center;
  }
  
  .footer-actions {
    width: 100%;
  }
  
  .footer-actions .btn {
    width: 100%;
  }
}
</style>
