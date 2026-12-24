/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "龚晨昊",
  title: "你好，我是龚晨昊",
  subTitle:
    "江南大学人工智能硕士在读，求职方向：Agent / AI Infra 工程师。在车联天下参与企业级 AI Agent 平台 Her 的研发，负责多引擎运行时、K8s Operator 与 Agent 安全执行；个人主导公司内部 LLM 资讯与情报平台「AI 前沿」。",
  avatar: require("./assets/images/avatar.jpg"), // Greeting 区域右侧的个人照片
  resumeLink: "", // 简历 PDF 含手机号，脱敏版就绪前不显示下载按钮
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/yanqing7914",
  blog: "https://gongchenhao.cn",
  gmail: "1976455917@qq.com",
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "技能特长",
  subTitle: "AGENT 工程 · LLM 应用 · 后端 · 云原生与工程化",
  skills: [
    emoji(
      "⚡ Agent 工程：Agent 运行时与多引擎融合、Skill 与工具调用设计、A2A / MCP、事件驱动的主动式 Agent、Agent 权限网关与安全执行；熟练使用 Claude Code、Codex、Cursor"
    ),
    emoji(
      "⚡ LLM 应用：LLM 内容流水线（多次评分、结构化抽取、向量召回 + 大模型判定）、模型选型与推理调优、调用幂等与预算熔断"
    ),
    emoji(
      "⚡ 后端与语言：Python、TypeScript、Go、SQL、Shell；FastAPI、Fastify；PostgreSQL、SQLite FTS5；基于 Git 的版本存储设计"
    ),
    emoji(
      "⚡ 云原生与工程化：Kubernetes（Operator、CRD、RBAC、多集群）、Docker、Nginx、Prometheus；GitHub Actions 多环境 CI/CD、版本化发布与回滚、自动化回归"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "TypeScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "Go",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Shell",
      fontAwesomeClassname: "fas fa-terminal"
    },
    {
      skillName: "Kubernetes",
      fontAwesomeClassname: "fas fa-dharmachakra"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Nginx",
      fontAwesomeClassname: "fas fa-server"
    },
    {
      skillName: "Prometheus",
      fontAwesomeClassname: "fas fa-chart-line"
    },
    {
      skillName: "GitHub Actions",
      fontAwesomeClassname: "fab fa-github"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "江南大学",
      logo: require("./assets/images/jiangnanLogo.png"),
      subHeader: "人工智能 硕士研究生",
      duration: "2025.09 – 2028.06",
      desc: "研究方向：多智能体协作高效模型"
    },
    {
      schoolName: "河南理工大学",
      logo: require("./assets/images/hpuLogo.png"),
      subHeader: "计算机科学与技术 本科"
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, //Set it to true to show Proficiency Section
  experience: [],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Agent 工程实习生",
      company: "车联天下",
      companylogo: require("./assets/images/chelianLogo.png"),
      date: "2026.03 – 至今",
      desc: "Her：企业级 AI Agent 平台。为每位员工配一个接入飞书的专属 AI Agent，底层融合 OpenClaw 与 Hermes 两个开源引擎，由 Operator 托管 800+ 实例。",
      descBullets: [
        "多引擎运行时：锁定上游官方镜像，118 个定制补丁按两个引擎源码补丁与 Runtime 胶水层三类统一管理，追上游无需 fork；一条命令热切换引擎，会话上下文跨引擎迁移，可回滚到上一个已验证版本。",
        "主动式 Agent 与多 Agent 协作：飞书会议、妙记、日程事件经声明式规则触发动作，动作账本保证幂等与重试，Agent 无需等用户发言即可主动做事；Agent 间通过 A2A 协议互调，以 Agent Card 声明能力。",
        "K8s 托管与性能：用 Go 开发 HerInstance Operator，支持自愈与 50 路并发健康检查，单轮检查从 250 分钟降到 10 秒；定位 Service 环境变量注入拖慢启动，Pod 启动从 12~14 分钟降到约 51 秒。",
        "安全与研发体系：运维 Agent 的集群权限由代码级网关约束（资产白名单、kubectl 参数逐项校验、全量审计）；为 Codex / Claude Code 开发研发流程插件，证据绑定 commit SHA；新版本自动回归，大模型归因失败并推送飞书卡片。"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "项目经验",
  subtitle: "个人主导与核心参与的项目",
  projects: [
    {
      projectName: "AI 前沿：企业级 LLM 资讯与情报平台",
      projectDesc:
        "个人主导，2026.08 – 至今。公司内部 AI 信息平台，大模型筛选、写作和事件归组，生成精选、热点与日/周/月报，经网页、RSS、MCP 服务人和 Agent。架构：采集 → 预筛 → 双评分 → 结构化与写作 → 事件归组 → 统一公开读取层 → 多出口；api（Fastify）、worker（pg-boss）、web（React Router SSR）三进程，PostgreSQL 存储。LLM 流水线：每条资料独立双评分后抽取结构化事实，事件归组先用 bge-m3 向量召回候选，再由大模型判断报道关系。成本与调优：付费请求记回执、重试复用已付费结果，分钟/小时/天三级预算熔断；实测选定主力模型（约 1.6 秒/次），调整推理 token 上限消除约 25% 截断失败；双环境经 self-hosted runner 按版本发布。",
      footerLink: [
        {
          name: "访问网站",
          url: "https://ai-frontier.auto-link.com.cn/"
        }
      ]
    },
    {
      projectName: "SkillPack：企业级 Agent Skill 分发平台",
      projectDesc:
        "设计与开发，2026.04。公司内部 Agent 技能商店，为 Her、Cursor、Claude Code 等客户端提供 Skill 与 Workflow 的发布、审核、检索、安装与升级；FastAPI 实现，53 个接口、137 个测试文件。Git 化版本管理：版本存储从压缩包加自建版本表迁移到 Git bare 仓库，以 -pre 与正式 tag 区分待审版和正式版，迁移期双写兼容老客户端。发布治理与检索：比对新旧快照自动判定 SemVer，FTS5 检索加中文同义词扩展。客户端静默升级：懒检查加冷却期，auto / prompt / manual 三种策略，checksum 识别并备份本地改动，原子 rename 写入，任一阶段失败可回滚。"
    },
    {
      projectName: "FakeGps：免 root 的 Android 模拟定位工具",
      projectDesc:
        "个人项目。基于 Android 公开的测试定位接口接管系统 gps 和 network 定位来源，支持地图选点、坐标输入、路线模拟与悬浮摇杆，带品牌设置引导和诊断日志导出；包含 JVM 单元测试和设备回归测试。技术栈：Kotlin、Android SDK。",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/yanqing7914/FakeGps"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: "",
  subtitle: "",
  achievementsCards: [],
  display: false // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "",
  subtitle: "",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "",
  subtitle: "",
  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: "",
  subtitle: "",
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "简历",
  subtitle: "下载我的简历",
  display: false // 脱敏版 PDF 就绪前隐藏
};

const contactInfo = {
  title: emoji("联系我 ☎️"),
  subtitle: "欢迎通过邮件联系我，交流 AI Infra / Agent 平台相关的机会。",
  number: "",
  email_address: "1976455917@qq.com"
};

// Twitter Section

const twitterDetails = {
  userName: "",
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
