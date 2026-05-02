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

  // 媒体任务（生成中/排队/失败/完成） — 内容中心 任务中心 folder 的数据源
  // mode: speech|mix|ip|aivid|aiimg
  // status: running|queued|failed|done
  // assetId: done 时连回 MOCK.assets
  mediaTasks: [
    { id: "t_run_speech", mode: "speech", title: "真人口播_新品种草_15s", status: "running", progress: 47, stage: "合成音频", stageIndex: 2, eta: "约 1 分钟", submittedAt: "刚刚", thumb: grad("ec4899", "8b5cf6"),
      config: { voice: "v1", lang: "cn", music: "m2", ratio: "9:16", caption: "wordbyword" },
      prompt: "姐妹们，我回购第三次的精华液终于上链接了！主打成分是 5% 烟酰胺 + 神经酰胺，30 天黑头真的少了好多…",
      credits: 85 },
    { id: "t_run_aivid", mode: "aivid", title: "AI视频_海边日落_cinematic_5s", status: "running", progress: 82, stage: "导出视频", stageIndex: 4, eta: "约 20 秒", submittedAt: "1 分钟前", thumb: grad("10b981", "06b6d4"),
      config: { model: "seedance2", dur: "5", ratio: "9:16" },
      prompt: "海边日落，金色光线穿过海面，慢镜头，电影质感，4K 超清",
      credits: 60 },
    { id: "t_queue_mix", mode: "mix", title: "混剪_618促销_30s", status: "queued", progress: 0, stage: "排队中", stageIndex: -1, eta: "前面还有 1 个任务", submittedAt: "2 分钟前", thumb: grad("06b6d4", "2f6feb"),
      config: { lang: "cn", music: "m1", ratio: "9:16", dur: "30" },
      prompt: "卡点节奏快一些，前 3 秒抓眼球，重点突出夏季促销价 99 元 3 件套",
      credits: 160 },
    { id: "t_fail_aiimg", mode: "aiimg", title: "AI生图_小红书封面_4张", status: "failed", progress: 64, stage: "高清重绘", stageIndex: 3, reason: "内容审核未通过：检测到品牌词", submittedAt: "8 分钟前", thumb: grad("fbbf24", "f43f5e"),
      config: { model: "flux", ratio: "3:4", count: 4 },
      prompt: "小红书封面，早 C 晚 A 护肤攻略，明亮清新，加粗文字标题，参考某国际大牌广告调性",
      credits: 32 },
    { id: "t_done_ip", mode: "ip", title: "超级IP_品牌故事_60s", status: "done", progress: 100, stage: "已完成", stageIndex: 5, finishedAt: "今天 14:22", submittedAt: "今天 14:18", thumb: grad("8b5cf6", "3b82f6"),
      config: { voice: "v3", lang: "cn", music: "m1", ratio: "9:16" },
      prompt: "我们是新锐有机护肤品牌，三位创始人来自皮肤研究所，每款产品都做过 30 天敏感肌测试…",
      credits: 240, assetId: "a5", duration: "1:00", size: "58.2MB" },
    { id: "t_done_speech", mode: "speech", title: "真人口播_夏季护肤_15s", status: "done", progress: 100, stage: "已完成", stageIndex: 5, finishedAt: "今天 11:08", submittedAt: "今天 11:04", thumb: grad("ec4899", "8b5cf6"),
      config: { voice: "v1", lang: "cn", music: "m2", ratio: "9:16", caption: "wordbyword" },
      prompt: "夏天油皮姐妹必备的清爽精华，质地清爽好吸收，敏感肌也能用…",
      credits: 85, assetId: "a1", duration: "0:15", size: "12.4MB" },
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

  // 智能体的预置对话历史(进入对话子界面时展示)
  agentChats: {
    1: [
      { role: "assistant", content: "嗨~ 我是小红书文案大师 ✍️\n\n帮你产出爆款笔记 / 标题 / 封面文案 / 评论区互动话术。\n\n直接告诉我:\n• 你做的是哪个赛道(美妆 / 母婴 / 家居 / 美食…)\n• 想推哪个产品或选题\n• 期待的调性(种草 / 干货 / 测评)\n\n我会按平台调性出 3 版给你挑。" },
      { role: "user", content: "我做敏感肌护肤,想推一款 B5 修护精华,目标人群是 25-30 岁刚开始关注成分的女生" },
      { role: "assistant", content: "收到!敏感肌 + B5 + 成分初学者 —— 这条线我熟。\n\n我先给你三个不同钩子的版本,标题 + 正文要点 + 封面文案:\n\n**版本 1 · 痛点切入**\n标题: 烂脸第 7 天我才知道,B5 不是智商税\n正文: 翻车经历 → 成分排查 → 找到 B5 → 30 天对比图\n封面: 红斑脸 vs 修复后 · 红色冲突感\n\n**版本 2 · 干货拆解**\n标题: B5 浓度多少才有用?我把 6 款撕开成分表\n正文: B5 作用机制 → 浓度梯度 → 6 款横评 → pick 这款的理由\n封面: 6 瓶并排 · 下方百分比标注\n\n**版本 3 · 场景化**\n标题: 换季泛红又来了?睡前 3 滴稳住屏障\n正文: 泛红原因 → 屏障类比图 → 用前/用后皮肤镜对比 → 用法 step\n封面: 半张脸特写 · 一滴精华滴在颧骨\n\n要哪一版我展开成完整笔记?或者换个角度试试?" },
    ],
    2: [
      { role: "assistant", content: "你好 📊 我是数据分析助理。\n\n把后台数据丢给我(截图 / 表格 / CSV 都行),我可以:\n• 自动整理周报 / 月报\n• 拆解播放量 / 互动率波动原因\n• 对标竞品做矩阵图\n• 一键生成 PPT 汇报版本\n\n或者直接告诉我你最关心的指标。" },
      { role: "user", content: "上周抖音账号播放量从 12w 跌到 7w,帮我看看" },
      { role: "assistant", content: "好,先快速诊断三层 —— 内容、算法、外部:\n\n**内容层(自身可控)**\n• 标题钩子是否变弱(对比上上周前 3 秒留存)\n• 选题是否扎堆(连续发同一垂类 3 条以上)\n• 发布时间是否漂移(从黄金 19-21 点滑到非高峰)\n\n**算法层(平台变量)**\n• 完播率是否跌破 35%(算法红线)\n• 互动率(评论 / 收藏 / 转发)同比变化\n• 是否有内容被限流(看不到推荐池流入)\n\n**外部层(行业大盘)**\n• 同赛道头部账号同期是否也下滑\n• 平台是否有新政策 / 新算法\n\n**建议:** 把上周 7 条视频的「完播率 / 5s 留存 / 互动率」给我,我帮你定位是哪一类的问题。" },
    ],
    3: [
      { role: "assistant", content: "Hi 💡 我是选题策划官。\n\n每天从全网热点(微博 / 知乎 / 小红书 / 抖音 / B 站 / 头条)里筛选与你赛道匹配的爆款选题。\n\n我能帮你:\n• 早 9 点推送当日 5-10 条选题候选\n• 给每个选题打热度分 + 适配度分\n• 出 1-2 个差异化角度防止撞车\n\n告诉我你的赛道 + 人设,我现在就跑一轮试试。" },
    ],
    4: [
      { role: "assistant", content: "Hey 🎤 我是直播脚本官。\n\n专精带货直播话术、场控节奏、FAQ 库。\n\n你只需要给我:\n• 货品(SKU / 卖点 / 价格)\n• 客单价区间\n• 直播时长\n\n我就能产出:\n1. 开播暖场话术(5 分钟)\n2. 单品讲解脚本(每款 3-5 分钟)\n3. 互动 / 抽奖 / 福利节奏\n4. 30+ 条常见问题 FAQ\n5. 收口逼单话术\n\n来,把这场直播的货品丢过来。" },
    ],
  },

  // 全球 AI 助手 — 最近对话(右侧栏 mock)
  recentChats: [
    { id: 1, model: "claude",   title: "竞品分析 · 美妆赛道",      time: "10 分钟前" },
    { id: 2, model: "gemini",   title: "30 页产品白皮书速读",      time: "今天 11:24" },
    { id: 3, model: "deepseek", title: "Python 爬虫脚本",          time: "昨天" },
    { id: 4, model: "gpt",      title: "中英技术文档互译",          time: "昨天" },
    { id: 5, model: "qwen",     title: "小红书种草文案润色",        time: "前天" },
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
