const jobs = [
  {
    id: 1,
    title: '高级前端工程师',
    department: '技术部',
    location: '北京',
    salary: '25k-40k',
    experience: '3-5年',
    education: '本科及以上',
    jobType: '全职',
    publishDate: '2026-04-20',
    views: 328,
    tags: ['Vue3', 'React', 'TypeScript', 'Node.js'],
    description: {
      responsibilities: [
        '负责公司产品前端架构设计和核心功能开发',
        '与产品经理、UI设计师紧密配合，确保项目按时交付',
        '优化前端性能，提升用户体验',
        '指导初级工程师，参与代码评审',
        '参与技术选型和技术文档编写'
      ],
      requirements: [
        '3年以上前端开发经验，有大型项目经验优先',
        '精通 Vue3/React 等主流前端框架',
        '熟练使用 TypeScript，了解类型系统设计',
        '熟悉 Node.js，有后端开发经验者优先',
        '了解前端工程化，熟练使用 Webpack/Vite 等构建工具',
        '具备良好的沟通能力和团队协作精神'
      ]
    },
    company: {
      name: '某科技有限公司',
      size: '100-500人',
      industry: '互联网/信息技术'
    }
  },
  {
    id: 2,
    title: 'Java后端开发工程师',
    department: '技术部',
    location: '上海',
    salary: '20k-35k',
    experience: '3-5年',
    education: '本科及以上',
    jobType: '全职',
    publishDate: '2026-04-18',
    views: 256,
    tags: ['Java', 'Spring Boot', 'MySQL', 'Redis'],
    description: {
      responsibilities: [
        '负责公司核心业务系统的后端开发和维护',
        '参与系统架构设计，确保系统的高可用和高性能',
        '与前端团队协作，设计并实现 RESTful API',
        '优化数据库查询，提升系统性能',
        '编写技术文档和单元测试'
      ],
      requirements: [
        '3年以上 Java 开发经验',
        '精通 Spring Boot、Spring Cloud 等框架',
        '熟悉 MySQL、Redis 等数据库和缓存技术',
        '了解微服务架构，有实际项目经验者优先',
        '熟悉 Git 等版本控制工具',
        '具备良好的问题分析和解决能力'
      ]
    },
    company: {
      name: '某互联网公司',
      size: '500-1000人',
      industry: '电子商务'
    }
  },
  {
    id: 3,
    title: '产品经理',
    department: '产品部',
    location: '深圳',
    salary: '18k-30k',
    experience: '2-4年',
    education: '本科及以上',
    jobType: '全职',
    publishDate: '2026-04-15',
    views: 189,
    tags: ['产品设计', '需求分析', '原型设计', 'Axure'],
    description: {
      responsibilities: [
        '负责产品需求调研、分析和产品规划',
        '编写产品需求文档（PRD），绘制产品原型',
        '与技术团队紧密配合，推动产品迭代',
        '跟踪产品数据，持续优化产品体验',
        '协调各部门资源，确保项目顺利进行'
      ],
      requirements: [
        '2年以上互联网产品经理经验',
        '熟悉产品设计流程，能独立完成产品规划',
        '熟练使用 Axure、墨刀等原型设计工具',
        '具备良好的逻辑思维和沟通能力',
        '有ToB产品经验者优先',
        '了解技术实现原理，能与开发团队顺畅沟通'
      ]
    },
    company: {
      name: '某科技有限公司',
      size: '100-500人',
      industry: '互联网/信息技术'
    }
  },
  {
    id: 4,
    title: 'UI/UX设计师',
    department: '设计部',
    location: '杭州',
    salary: '15k-25k',
    experience: '1-3年',
    education: '本科及以上',
    jobType: '全职',
    publishDate: '2026-04-12',
    views: 215,
    tags: ['Figma', 'Sketch', '用户研究', '交互设计'],
    description: {
      responsibilities: [
        '负责产品的UI界面设计和交互设计',
        '参与用户研究，了解用户需求和痛点',
        '制作高保真原型和设计规范',
        '与开发团队配合，确保设计落地',
        '跟踪产品上线后的用户反馈，持续优化设计'
      ],
      requirements: [
        '1年以上UI/UX设计经验',
        '熟练使用 Figma、Sketch、PS 等设计工具',
        '有完整的作品集，能展示设计思路和成果',
        '了解用户研究方法，有实际用户调研经验者优先',
        '具备良好的审美和视觉设计能力',
        '有动效设计经验者优先'
      ]
    },
    company: {
      name: '某设计公司',
      size: '50-100人',
      industry: '设计服务'
    }
  },
  {
    id: 5,
    title: '测试工程师',
    department: '技术部',
    location: '广州',
    salary: '12k-20k',
    experience: '1-3年',
    education: '本科及以上',
    jobType: '全职',
    publishDate: '2026-04-10',
    views: 142,
    tags: ['功能测试', '自动化测试', '接口测试', 'Selenium'],
    description: {
      responsibilities: [
        '负责产品的功能测试、接口测试和性能测试',
        '制定测试计划，编写测试用例',
        '执行测试，发现并跟踪缺陷',
        '参与自动化测试框架的搭建和维护',
        '与开发团队协作，提升产品质量'
      ],
      requirements: [
        '1年以上软件测试经验',
        '熟悉软件测试流程和方法',
        '会使用至少一种自动化测试工具（Selenium、Appium等）',
        '了解接口测试，会使用 Postman、JMeter 等工具',
        '有编程基础（Python/Java）者优先',
        '工作认真细致，有良好的沟通能力'
      ]
    },
    company: {
      name: '某互联网公司',
      size: '500-1000人',
      industry: '金融科技'
    }
  },
  {
    id: 6,
    title: '运营专员',
    department: '运营部',
    location: '北京',
    salary: '8k-15k',
    experience: '1-2年',
    education: '本科及以上',
    jobType: '全职',
    publishDate: '2026-04-08',
    views: 98,
    tags: ['内容运营', '用户运营', '数据分析', '活动策划'],
    description: {
      responsibilities: [
        '负责产品内容的策划和更新',
        '策划并执行线上线下活动',
        '分析用户行为数据，提出运营优化建议',
        '维护用户关系，提升用户活跃度和留存率',
        '与各部门协作，推动运营目标达成'
      ],
      requirements: [
        '1年以上互联网运营经验',
        '熟悉内容运营、用户运营等工作内容',
        '会使用基本的数据统计和分析工具',
        '具备良好的文案撰写能力',
        '有活动策划经验者优先',
        '工作积极主动，有良好的沟通协调能力'
      ]
    },
    company: {
      name: '某科技有限公司',
      size: '100-500人',
      industry: '互联网/信息技术'
    }
  }
]

const departments = ['全部', '技术部', '产品部', '设计部', '运营部', '市场部']
const locations = ['全部', '北京', '上海', '深圳', '杭州', '广州', '成都', '武汉', '西安']
const experiences = ['全部', '1年以内', '1-2年', '1-3年', '2-4年', '3-5年', '5年以上']
const salaryRanges = ['全部', '8k-15k', '12k-20k', '15k-25k', '18k-30k', '20k-35k', '25k-40k', '40k以上']

export { jobs, departments, locations, experiences, salaryRanges }
