<template>
  <div id="JobApply">
    <div class="banner container-fuild text-center">简历投递</div>
    
    <div class="container">
      <div class="breadcrumb-wrapper wow fadeIn">
        <ol class="breadcrumb">
          <li><router-link to="/">首页</router-link></li>
          <li><router-link to="/joblist">工作机会</router-link></li>
          <li v-if="job">
            <router-link :to="'/jobdetail/' + job.id">{{ job.title }}</router-link>
          </li>
          <li class="active">在线投递</li>
        </ol>
      </div>
      
      <div v-if="showSuccess" class="success-section wow fadeInUp">
        <div class="success-card">
          <div class="success-icon">
            <span class="glyphicon glyphicon-ok-circle"></span>
          </div>
          <h2>投递成功！</h2>
          <p>您的简历已成功提交，我们将尽快与您联系。</p>
          <div class="success-actions">
            <button class="btn btn-primary" @click="goToJobList">
              <span class="glyphicon glyphicon-list"></span> 查看更多职位
            </button>
            <button class="btn btn-default" @click="resetForm">
              <span class="glyphicon glyphicon-refresh"></span> 继续投递
            </button>
          </div>
        </div>
      </div>
      
      <div v-else class="apply-container">
        <div v-if="job" class="job-info-section wow fadeInUp">
          <div class="job-info-card">
            <div class="job-info-header">
              <h3>
                <span class="glyphicon glyphicon-briefcase"></span>
                应聘职位
              </h3>
            </div>
            <div class="job-info-body">
              <div class="job-title-row">
                <span class="job-title">{{ job.title }}</span>
                <span class="job-salary">{{ job.salary }}</span>
              </div>
              <div class="job-meta-row">
                <span class="meta-item">
                  <span class="glyphicon glyphicon-map-marker"></span>
                  {{ job.location }}
                </span>
                <span class="meta-item">
                  <span class="glyphicon glyphicon-calendar"></span>
                  {{ job.experience }}
                </span>
                <span class="meta-item">
                  <span class="glyphicon glyphicon-time"></span>
                  {{ job.jobType }}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="form-section wow fadeInUp" style="animationDelay: 0.1s">
          <div class="form-card">
            <div class="form-header">
              <h3>
                <span class="glyphicon glyphicon-edit"></span>
                填写简历信息
              </h3>
              <p class="required-tip">带 <span class="text-danger">*</span> 为必填项</p>
            </div>
            
            <form @submit.prevent="submitForm" class="apply-form">
              <div class="form-section-title">
                <h4><span class="glyphicon glyphicon-user"></span> 基本信息</h4>
              </div>
              
              <div class="row">
                <div class="col-xs-12 col-sm-6">
                  <div class="form-group" :class="{ 'has-error': errors.name }">
                    <label class="control-label">
                      姓名 <span class="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      class="form-control"
                      v-model="formData.name"
                      placeholder="请输入您的真实姓名"
                      @blur="validateField('name')"
                    />
                    <span v-if="errors.name" class="help-block">{{ errors.name }}</span>
                  </div>
                </div>
                
                <div class="col-xs-12 col-sm-6">
                  <div class="form-group" :class="{ 'has-error': errors.phone }">
                    <label class="control-label">
                      手机号码 <span class="text-danger">*</span>
                    </label>
                    <input
                      type="tel"
                      class="form-control"
                      v-model="formData.phone"
                      placeholder="请输入您的手机号码"
                      maxlength="11"
                      @blur="validateField('phone')"
                    />
                    <span v-if="errors.phone" class="help-block">{{ errors.phone }}</span>
                  </div>
                </div>
              </div>
              
              <div class="row">
                <div class="col-xs-12 col-sm-6">
                  <div class="form-group" :class="{ 'has-error': errors.email }">
                    <label class="control-label">
                      电子邮箱 <span class="text-danger">*</span>
                    </label>
                    <input
                      type="email"
                      class="form-control"
                      v-model="formData.email"
                      placeholder="请输入您的电子邮箱"
                      @blur="validateField('email')"
                    />
                    <span v-if="errors.email" class="help-block">{{ errors.email }}</span>
                  </div>
                </div>
                
                <div class="col-xs-12 col-sm-6">
                  <div class="form-group">
                    <label class="control-label">性别</label>
                    <div class="radio-group">
                      <label class="radio-inline">
                        <input type="radio" v-model="formData.gender" value="男" /> 男
                      </label>
                      <label class="radio-inline">
                        <input type="radio" v-model="formData.gender" value="女" /> 女
                      </label>
                      <label class="radio-inline">
                        <input type="radio" v-model="formData.gender" value="保密" /> 保密
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="row">
                <div class="col-xs-12 col-sm-6">
                  <div class="form-group">
                    <label class="control-label">年龄</label>
                    <input
                      type="number"
                      class="form-control"
                      v-model.number="formData.age"
                      placeholder="请输入年龄"
                      min="16"
                      max="70"
                    />
                  </div>
                </div>
                
                <div class="col-xs-12 col-sm-6">
                  <div class="form-group" :class="{ 'has-error': errors.education }">
                    <label class="control-label">
                      最高学历 <span class="text-danger">*</span>
                    </label>
                    <select
                      class="form-control"
                      v-model="formData.education"
                      @change="validateField('education')"
                    >
                      <option value="">请选择学历</option>
                      <option value="高中">高中</option>
                      <option value="大专">大专</option>
                      <option value="本科">本科</option>
                      <option value="硕士">硕士</option>
                      <option value="博士">博士</option>
                    </select>
                    <span v-if="errors.education" class="help-block">{{ errors.education }}</span>
                  </div>
                </div>
              </div>
              
              <div class="form-section-title">
                <h4><span class="glyphicon glyphicon-briefcase"></span> 工作经历</h4>
              </div>
              
              <div class="row">
                <div class="col-xs-12 col-sm-6">
                  <div class="form-group">
                    <label class="control-label">工作年限</label>
                    <select class="form-control" v-model="formData.experience">
                      <option value="">请选择工作年限</option>
                      <option value="1年以内">1年以内</option>
                      <option value="1-2年">1-2年</option>
                      <option value="3-5年">3-5年</option>
                      <option value="5-10年">5-10年</option>
                      <option value="10年以上">10年以上</option>
                    </select>
                  </div>
                </div>
                
                <div class="col-xs-12 col-sm-6">
                  <div class="form-group">
                    <label class="control-label">期望薪资</label>
                    <select class="form-control" v-model="formData.expectedSalary">
                      <option value="">请选择期望薪资</option>
                      <option value="5k以下">5k以下</option>
                      <option value="5k-8k">5k-8k</option>
                      <option value="8k-12k">8k-12k</option>
                      <option value="12k-18k">12k-18k</option>
                      <option value="18k-25k">18k-25k</option>
                      <option value="25k-35k">25k-35k</option>
                      <option value="35k以上">35k以上</option>
                      <option value="面议">面议</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div class="form-group">
                <label class="control-label">
                  当前公司 <span class="text-danger">*</span>
                </label>
                <input
                  type="text"
                  class="form-control"
                  v-model="formData.currentCompany"
                  placeholder="请输入当前公司名称（应届生请填写'无'）"
                  @blur="validateField('currentCompany')"
                />
                <span v-if="errors.currentCompany" class="help-block">{{ errors.currentCompany }}</span>
              </div>
              
              <div class="form-group">
                <label class="control-label">
                  当前职位 <span class="text-danger">*</span>
                </label>
                <input
                  type="text"
                  class="form-control"
                  v-model="formData.currentPosition"
                  placeholder="请输入当前职位名称（应届生请填写'无'）"
                  @blur="validateField('currentPosition')"
                />
                <span v-if="errors.currentPosition" class="help-block">{{ errors.currentPosition }}</span>
              </div>
              
              <div class="form-section-title">
                <h4><span class="glyphicon glyphicon-file"></span> 简历上传</h4>
              </div>
              
              <div class="form-group">
                <label class="control-label">上传简历附件</label>
                <div class="upload-area" @click="triggerFileUpload">
                  <input
                    type="file"
                    ref="fileInput"
                    style="display: none"
                    accept=".pdf,.doc,.docx,.txt"
                    @change="handleFileUpload"
                  />
                  <div class="upload-content">
                    <span class="glyphicon glyphicon-cloud-upload"></span>
                    <p v-if="!formData.resumeFile">点击或拖拽文件到此处上传</p>
                    <p v-else class="file-name">
                      <span class="glyphicon glyphicon-file"></span>
                      {{ formData.resumeFile.name }}
                    </p>
                    <p class="file-tip">支持 .pdf, .doc, .docx, .txt 格式，最大 10MB</p>
                  </div>
                </div>
              </div>
              
              <div class="form-section-title">
                <h4><span class="glyphicon glyphicon-pencil"></span> 自我介绍</h4>
              </div>
              
              <div class="form-group">
                <textarea
                  class="form-control"
                  v-model="formData.introduction"
                  rows="5"
                  placeholder="请简要介绍您的工作经历、技能特长等（选填）"
                  maxlength="500"
                ></textarea>
                <div class="char-count">
                  {{ formData.introduction.length }}/500
                </div>
              </div>
              
              <div class="form-actions">
                <button
                  type="submit"
                  class="btn btn-primary btn-lg submit-btn"
                  :disabled="isSubmitting"
                >
                  <span v-if="isSubmitting">
                    <span class="glyphicon glyphicon-refresh spinning"></span>
                    提交中...
                  </span>
                  <span v-else>
                    <span class="glyphicon glyphicon-send"></span>
                    提交简历
                  </span>
                </button>
                <button
                  type="button"
                  class="btn btn-default btn-lg"
                  @click="resetForm"
                >
                  <span class="glyphicon glyphicon-erase"></span>
                  重置
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup name="JobApply">
import { ref, reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import WOW from 'wow.js'
import { jobs } from '@/data/jobs'
import { trackEvent, trackPageView } from '@/data/analytics'

const route = useRoute()
const router = useRouter()

const job = ref(null)
const showSuccess = ref(false)
const isSubmitting = ref(false)
const fileInput = ref(null)

const formData = reactive({
  name: '',
  phone: '',
  email: '',
  gender: '保密',
  age: null,
  education: '',
  experience: '',
  expectedSalary: '',
  currentCompany: '',
  currentPosition: '',
  introduction: '',
  resumeFile: null
})

const errors = reactive({
  name: '',
  phone: '',
  email: '',
  education: '',
  currentCompany: '',
  currentPosition: ''
})

function validateField(field) {
  errors[field] = ''
  
  switch (field) {
    case 'name':
      if (!formData.name.trim()) {
        errors.name = '请输入您的姓名'
      } else if (formData.name.trim().length < 2) {
        errors.name = '姓名至少2个字符'
      }
      break
      
    case 'phone':
      if (!formData.phone.trim()) {
        errors.phone = '请输入手机号码'
      } else if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
        errors.phone = '请输入正确的手机号码'
      }
      break
      
    case 'email':
      if (!formData.email.trim()) {
        errors.email = '请输入电子邮箱'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = '请输入正确的电子邮箱格式'
      }
      break
      
    case 'education':
      if (!formData.education) {
        errors.education = '请选择最高学历'
      }
      break
      
    case 'currentCompany':
      if (!formData.currentCompany.trim()) {
        errors.currentCompany = '请输入当前公司名称（应届生请填写"无"）'
      }
      break
      
    case 'currentPosition':
      if (!formData.currentPosition.trim()) {
        errors.currentPosition = '请输入当前职位名称（应届生请填写"无"）'
      }
      break
  }
  
  return !errors[field]
}

function validateForm() {
  let isValid = true
  
  isValid = validateField('name') && isValid
  isValid = validateField('phone') && isValid
  isValid = validateField('email') && isValid
  isValid = validateField('education') && isValid
  isValid = validateField('currentCompany') && isValid
  isValid = validateField('currentPosition') && isValid
  
  return isValid
}

function handleFileUpload(event) {
  const file = event.target.files[0]
  if (file) {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain']
    const maxSize = 10 * 1024 * 1024
    
    if (!allowedTypes.includes(file.type) && 
        !['.pdf', '.doc', '.docx', '.txt'].some(ext => file.name.toLowerCase().endsWith(ext))) {
      alert('请上传 .pdf, .doc, .docx, .txt 格式的文件')
      return
    }
    
    if (file.size > maxSize) {
      alert('文件大小不能超过 10MB')
      return
    }
    
    formData.resumeFile = file
    trackEvent('file_upload', {
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type
    })
  }
}

function triggerFileUpload() {
  if (fileInput.value) {
    fileInput.value.click()
  }
}

async function submitForm() {
  if (!validateForm()) {
    return
  }
  
  isSubmitting.value = true
  
  trackEvent('form_submit', {
    jobId: job.value ? job.value.id : null,
    jobTitle: job.value ? job.value.title : null,
    hasResume: !!formData.resumeFile
  })
  
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  saveApplication()
  
  isSubmitting.value = false
  showSuccess.value = true
  
  trackEvent('apply_success', {
    jobId: job.value ? job.value.id : null,
    jobTitle: job.value ? job.value.title : null
  })
}

function saveApplication() {
  const applications = JSON.parse(localStorage.getItem('job_applications') || '[]')
  const application = {
    id: Date.now(),
    jobId: job.value ? job.value.id : null,
    jobTitle: job.value ? job.value.title : null,
    ...formData,
    resumeFileName: formData.resumeFile ? formData.resumeFile.name : null,
    submittedAt: new Date().toISOString(),
    status: '待处理'
  }
  applications.push(application)
  localStorage.setItem('job_applications', JSON.stringify(applications))
}

function resetForm() {
  formData.name = ''
  formData.phone = ''
  formData.email = ''
  formData.gender = '保密'
  formData.age = null
  formData.education = ''
  formData.experience = ''
  formData.expectedSalary = ''
  formData.currentCompany = ''
  formData.currentPosition = ''
  formData.introduction = ''
  formData.resumeFile = null
  
  Object.keys(errors).forEach(key => {
    errors[key] = ''
  })
  
  showSuccess.value = false
  
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

function goToJobList() {
  router.push('/joblist')
}

onMounted(() => {
  new WOW().init()
  
  const jobId = parseInt(route.params.jobId)
  if (jobId) {
    job.value = jobs.find(j => j.id === jobId) || null
  }
  
  trackPageView('/apply', '简历投递页面')
  trackEvent('page_enter', { page: 'job_apply' })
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

.apply-container {
  margin-bottom: 50px;
}

.success-section {
  display: flex;
  justify-content: center;
  padding: 60px 0;
}

.success-card {
  text-align: center;
  background: #fff;
  padding: 50px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  max-width: 500px;
}

.success-icon {
  width: 80px;
  height: 80px;
  background: #5cb85c;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.success-icon .glyphicon {
  font-size: 40px;
  color: #fff;
}

.success-card h2 {
  color: #333;
  margin-bottom: 15px;
}

.success-card p {
  color: #666;
  margin-bottom: 30px;
  font-size: 16px;
}

.success-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.success-actions .btn {
  padding: 12px 25px;
}

.job-info-section {
  margin-bottom: 20px;
}

.job-info-card {
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.job-info-header {
  background: #f8f9fa;
  padding: 12px 25px;
  border-bottom: 1px solid #e9ecef;
}

.job-info-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.job-info-header h3 .glyphicon {
  margin-right: 8px;
  color: #1e73be;
}

.job-info-body {
  padding: 20px 25px;
}

.job-title-row {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 10px;
}

.job-title-row .job-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.job-title-row .job-salary {
  font-size: 18px;
  font-weight: 700;
  color: #ff6600;
}

.job-meta-row {
  display: flex;
  gap: 25px;
}

.job-meta-row .meta-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  color: #666;
}

.job-meta-row .meta-item .glyphicon {
  color: #999;
}

.form-section {
  margin-bottom: 30px;
}

.form-card {
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.form-header {
  background: #f8f9fa;
  padding: 15px 25px;
  border-bottom: 1px solid #e9ecef;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.form-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.form-header h3 .glyphicon {
  margin-right: 8px;
  color: #1e73be;
}

.required-tip {
  margin: 0;
  font-size: 13px;
  color: #888;
}

.apply-form {
  padding: 25px;
}

.form-section-title {
  margin: 25px 0 15px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e9ecef;
}

.form-section-title:first-child {
  margin-top: 0;
}

.form-section-title h4 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.form-section-title h4 .glyphicon {
  margin-right: 8px;
  color: #1e73be;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  font-weight: 500;
  color: #555;
  margin-bottom: 8px;
}

.form-control {
  height: 42px;
  border-radius: 4px;
  border: 1px solid #ddd;
  transition: border-color 0.3s ease;
}

.form-control:focus {
  border-color: #1e73be;
  box-shadow: 0 0 0 2px rgba(30, 115, 190, 0.1);
}

.radio-group {
  margin-top: 8px;
}

.radio-inline {
  margin-right: 20px;
  cursor: pointer;
}

.radio-inline input {
  margin-right: 5px;
}

.upload-area {
  border: 2px dashed #ddd;
  border-radius: 8px;
  padding: 40px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #fafafa;
}

.upload-area:hover {
  border-color: #1e73be;
  background: rgba(30, 115, 190, 0.02);
}

.upload-content .glyphicon {
  font-size: 40px;
  color: #ccc;
  margin-bottom: 10px;
}

.upload-content p {
  margin: 5px 0;
  color: #666;
}

.upload-content .file-name {
  color: #1e73be;
  font-weight: 500;
}

.upload-content .file-tip {
  font-size: 12px;
  color: #999;
}

textarea.form-control {
  height: auto;
  resize: vertical;
}

.char-count {
  text-align: right;
  font-size: 12px;
  color: #999;
  margin-top: 5px;
}

.form-actions {
  margin-top: 40px;
  padding-top: 25px;
  border-top: 1px solid #e9ecef;
  display: flex;
  gap: 15px;
  justify-content: center;
}

.form-actions .btn {
  padding: 12px 40px;
  font-size: 16px;
  min-width: 150px;
}

.submit-btn {
  background: #1e73be;
  border-color: #1e73be;
}

.submit-btn:hover {
  background: #155a94;
  border-color: #155a94;
}

.submit-btn:disabled {
  background: #ccc;
  border-color: #ccc;
  cursor: not-allowed;
}

.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.has-error .form-control {
  border-color: #a94442;
}

.has-error .help-block {
  color: #a94442;
  margin: 5px 0 0;
  font-size: 13px;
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
  
  .success-section {
    padding: 40px 15px;
  }
  
  .success-card {
    padding: 30px 20px;
  }
  
  .success-actions {
    flex-direction: column;
  }
  
  .success-actions .btn {
    width: 100%;
  }
  
  .job-info-card,
  .form-card {
    margin: 0 15px;
  }
  
  .job-info-header,
  .form-header {
    padding: 12px 15px;
  }
  
  .job-info-body {
    padding: 15px;
  }
  
  .job-title-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .job-meta-row {
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .apply-form {
    padding: 15px;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .form-actions .btn {
    width: 100%;
  }
}
</style>
