// Mock data for the prototype
const MOCK = {
  user: { name: "OpenClaw团队", avatar: "OC", plan: "企业版", credits: 18420 },

  notifications: [
    { id: 1, type: "success", title: "真人口播视频制作完成", desc: "「夏季护肤三件套种草」已生成,可前往资产中心查看", time: "刚刚", unread: true, icon: "video" },
    { id: 2, type: "warn", title: "小红书账号认证即将过期", desc: "账号「@护肤小姐姐」将在2天后过期,请及时重新认证", time: "10分钟前", unread: true, icon: "warn" },
    { id: 3, type: "info", title: "发布任务已完成", desc: "8条内容已成功发布到抖音/小红书/视频号,共触达 3.2k 次", time: "1小时前", unread: true, icon: "broadcast" },
    { id: 4, type: "info", title: "Claude 4.5 已上线", desc: "全球AI助手新增 Claude 4.5 Sonnet 模型,支持更长上下文", time: "3小时前", unread: false, icon: "sparkle" },
    { id: 5, type: "success", title: "周报已生成", desc: "本周运营日报已发送到你的邮箱", time: "昨天", unread: false, icon: "doc" },
  ],

  recharge: [
    { id: "s", credits: 1000, price: 99, extra: 0 },
    { id: "m", credits: 5000, price: 468, extra: 500, hot: true },
    { id: "l", credits: 12000, price: 999, extra: 2000 },
    { id: "xl", credits: 30000, price: 2288, extra: 6000 },
  ],
  creditHistory: [
    { id: 1, type: "spend", desc: "AI 视频生成 · 10秒 · 横屏", credits: -120, time: "2026-04-25 14:22" },
    { id: 2, type: "spend", desc: "真人口播 · 45秒 · 粤语", credits: -85, time: "2026-04-25 11:08" },
    { id: 3, type: "recharge", desc: "套餐充值 · 进阶版", credits: +5500, time: "2026-04-24 19:30" },
    { id: 4, type: "spend", desc: "AI 生图 · 小红书封面 × 4", credits: -32, time: "2026-04-24 16:45" },
    { id: 5, type: "spend", desc: "混剪工厂 · 60秒", credits: -160, time: "2026-04-24 10:02" },
    { id: 6, type: "spend", desc: "文案AI · 小红书 × 3", credits: -15, time: "2026-04-23 22:18" },
  ],

  models: {
    video: [
      { value: "seedance2", label: "Seedance 2.0", desc: "电影级", icon: "🎬" },
      { value: "kling", label: "Kling 2.0", desc: "动作流畅", icon: "🌊" },
      { value: "sora", label: "Sora Turbo", desc: "快速生成", icon: "⚡" },
      { value: "runway", label: "Runway Gen-4", desc: "风格化", icon: "🎨" },
      { value: "hailuo", label: "海螺 02", desc: "真实感", icon: "🐚" },
    ],
    image: [
      { value: "flux", label: "Flux 1.1 Pro", desc: "通用", icon: "⚡" },
      { value: "midjourney", label: "Midjourney v7", desc: "艺术", icon: "🎨" },
      { value: "ideogram", label: "Ideogram 3", desc: "文字清晰", icon: "🔤" },
      { value: "seedream", label: "Seedream 3", desc: "中文优化", icon: "🌸" },
      { value: "sdxl", label: "SDXL Turbo", desc: "快速", icon: "⚡" },
    ],
    voice: [
      { value: "v1", label: "温柔女声·小雅", desc: "24岁" },
      { value: "v2", label: "活泼女声·晓晓", desc: "18岁" },
      { value: "v3", label: "沉稳男声·志远", desc: "32岁" },
      { value: "v4", label: "磁性男声·云泽", desc: "28岁" },
      { value: "v5", label: "亲和女声·知夏", desc: "26岁" },
    ],
    language: [
      { value: "cn", label: "中文·普通话" },
      { value: "cn-yue", label: "中文·粤语" },
      { value: "en", label: "English" },
      { value: "jp", label: "日本語" },
      { value: "kr", label: "한국어" },
      { value: "es", label: "Español" },
    ],
    music: [
      { value: "none", label: "不使用背景音乐" },
      { value: "m1", label: "轻快电子 · Upbeat" },
      { value: "m2", label: "舒缓治愈 · Calm" },
      { value: "m3", label: "激昂燃向 · Epic" },
      { value: "m4", label: "小红书爆款 BGM" },
      { value: "m5", label: "抖音热门 BGM" },
    ],
  },

  platforms: [
    { id: "xhs", name: "小红书", color: "#FF2442", icon: "📕", accounts: 3 },
    { id: "dy", name: "抖音", color: "#000", icon: "🎵", accounts: 2 },
    { id: "sph", name: "视频号", color: "#07C160", icon: "💬", accounts: 1 },
    { id: "ks", name: "快手", color: "#FF6C2C", icon: "⚡", accounts: 2 },
    { id: "bili", name: "B站", color: "#FB7299", icon: "📺", accounts: 1 },
    { id: "wb", name: "微博", color: "#E6162D", icon: "🔥", accounts: 1 },
    { id: "tt", name: "TikTok", color: "#25F4EE", icon: "🎭", accounts: 1 },
    { id: "yt", name: "YouTube", color: "#FF0000", icon: "▶️", accounts: 0 },
  ],

  accounts: [
    { id: 1, platform: "xhs", name: "@护肤小姐姐", followers: "12.4w", status: "ok", expired: false },
    { id: 2, platform: "xhs", name: "@美妆日记本", followers: "3.2w", status: "ok", expired: false },
    { id: 3, platform: "xhs", name: "@学生党省钱", followers: "8.9w", status: "expired", expired: true },
    { id: 4, platform: "dy", name: "@护肤挑战赛", followers: "45.7w", status: "ok", expired: false },
    { id: 5, platform: "dy", name: "@实验室报告", followers: "2.1w", status: "ok", expired: false },
    { id: 6, platform: "sph", name: "护肤小姐姐", followers: "5.6w", status: "ok", expired: false },
    { id: 7, platform: "ks", name: "@平价好物分享", followers: "18.3w", status: "ok", expired: false },
  ],

  // Asset library — used in asset center & material pickers
  assets: [
    { id: "a1", type: "video", name: "真人口播_夏季护肤_15s", thumb: grad("ec4899", "8b5cf6"), duration: "0:15", size: "12.4MB", date: "今天 14:22", status: "done", tags: ["口播", "护肤"] },
    { id: "a2", type: "video", name: "混剪_新品上市_30s", thumb: grad("22d3ee", "3b82f6"), duration: "0:30", size: "28.1MB", date: "今天 11:08", status: "done", tags: ["混剪", "新品"] },
    { id: "a3", type: "image", name: "小红书封面_早C晚A", thumb: grad("fbbf24", "ec4899"), size: "1080×1440", date: "今天 09:15", status: "done", tags: ["封面", "小红书"] },
    { id: "a4", type: "image", name: "商品图_精华液_主图", thumb: grad("10b981", "22d3ee"), size: "1080×1080", date: "昨天", status: "done", tags: ["商品图"] },
    { id: "a5", type: "video", name: "超级IP_品牌故事_60s", thumb: grad("8b5cf6", "3b82f6"), duration: "1:00", size: "58.2MB", date: "昨天", status: "done", tags: ["IP", "品牌"] },
    { id: "a6", type: "image", name: "海报_520情人节活动", thumb: grad("f43f5e", "f59e0b"), size: "1242×2208", date: "昨天", status: "done", tags: ["海报", "活动"] },
    { id: "a7", type: "video", name: "AI视频_海边日落_cinematic", thumb: grad("3b82f6", "8b5cf6"), duration: "0:10", size: "18.6MB", date: "3天前", status: "done", tags: ["AI视频"] },
    { id: "a8", type: "image", name: "详情图_成分说明_第1页", thumb: grad("6366f1", "ec4899"), size: "1080×1920", date: "3天前", status: "done", tags: ["详情图"] },
    { id: "a9", type: "material", name: "原素材_博主Vlog原片", thumb: grad("4b5563", "6b7280"), duration: "3:42", size: "412MB", date: "4天前", uploaded: true, tags: ["原素材"] },
    { id: "a10", type: "material", name: "参考音频_温柔女声_demo.mp3", thumb: grad("0ea5e9", "6366f1"), duration: "0:28", size: "2.1MB", date: "4天前", uploaded: true, tags: ["音频"] },
    { id: "a11", type: "image", name: "品牌视觉_主色调_组图", thumb: grad("14b8a6", "3b82f6"), size: "2400×1600", date: "5天前", status: "done", tags: ["品牌"] },
    { id: "a12", type: "video", name: "AI视频_产品特写_慢动作", thumb: grad("f59e0b", "ec4899"), duration: "0:08", size: "14.2MB", date: "5天前", status: "done", tags: ["AI视频"] },
  ],

  publishHistory: [
    { id: 1, title: "夏季护肤三件套种草", platform: "xhs", account: "@护肤小姐姐", time: "今天 10:22", status: "success", views: "2.4k", likes: 186 },
    { id: 2, title: "夏季护肤三件套种草", platform: "dy", account: "@护肤挑战赛", time: "今天 10:22", status: "success", views: "18.7k", likes: 1342 },
    { id: 3, title: "早C晚A 完整指南", platform: "xhs", account: "@美妆日记本", time: "今天 09:15", status: "success", views: "892", likes: 64 },
    { id: 4, title: "新品上市预告", platform: "sph", account: "护肤小姐姐", time: "昨天 20:30", status: "failed", reason: "内容包含敏感词", views: "-", likes: 0 },
    { id: 5, title: "520 情人节活动", platform: "xhs", account: "@护肤小姐姐", time: "昨天 18:00", status: "scheduled", views: "-", likes: 0 },
    { id: 6, title: "成分党必看", platform: "bili", account: "实验室报告", time: "昨天 15:42", status: "success", views: "5.8k", likes: 412 },
  ],

  // AI agents (created by user)
  agents: [
    { id: 1, name: "小红书文案大师", role: "资深内容策划", avatar: "✍️", color: "#f43f5e", desc: "专精小红书爆款文案,熟悉平台调性和热门话题", skills: ["联网搜索", "文案生成"], chats: 124 },
    { id: 2, name: "数据分析助理", role: "数据分析师", avatar: "📊", color: "#10b981", desc: "自动分析各平台后台数据,生成日报周报", skills: ["数据分析", "生成报告", "PPT制作"], chats: 48 },
    { id: 3, name: "选题策划官", role: "内容策划", avatar: "💡", color: "#f59e0b", desc: "每日从全网热点中为你挖掘爆款选题", skills: ["联网搜索", "趋势分析"], chats: 212 },
    { id: 4, name: "直播脚本官", role: "直播话术专家", avatar: "🎤", color: "#8b5cf6", desc: "生成场控话术和 FAQ,适配带货直播", skills: ["文案生成", "话术优化"], chats: 16 },
  ],

  // Global AI models
  globalAI: [
    { id: "claude", name: "Claude 4.5 Sonnet", vendor: "Anthropic", color: "#C47B4F", tags: ["推理", "写代码", "长文"], desc: "平衡能力最强,写代码推荐" },
    { id: "gpt", name: "GPT-5", vendor: "OpenAI", color: "#10A37F", tags: ["通用", "多模态"], desc: "OpenAI 旗舰模型" },
    { id: "gemini", name: "Gemini 2.5 Pro", vendor: "Google", color: "#4285F4", tags: ["长文档", "超长上下文"], desc: "2M tokens 超长上下文" },
    { id: "qwen", name: "Qwen 3 Max", vendor: "阿里通义", color: "#FF6A00", tags: ["中文", "创作"], desc: "中文创作首选" },
    { id: "deepseek", name: "DeepSeek V3.5", vendor: "DeepSeek", color: "#4D6BFE", tags: ["中文", "代码"], desc: "性价比之王" },
    { id: "glm", name: "GLM-5 本地版", vendor: "智谱AI", color: "#6366F1", tags: ["本地私有", "隐私"], desc: "本地部署,数据不出内网" },
  ],
};

function grad(a, b) {
  return `linear-gradient(135deg, #${a} 0%, #${b} 100%)`;
}

window.MOCK = MOCK;
