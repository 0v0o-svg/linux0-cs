// 应用程序定义 - 包含 50+ 个功能齐全的应用程序

const APP_CATEGORIES = {
    SYSTEM: '系统工具',
    DEVELOPMENT: '开发工具',
    INTERNET: '互联网',
    MULTIMEDIA: '多媒体',
    OFFICE: '办公应用',
    GRAPHICS: '图形图像',
    EDUCATION: '教育学习',
    GAMES: '游戏娱乐',
    UTILITIES: '实用工具'
};

// 50+ 个应用程序完整列表
const applications = [
    // 系统工具 (1-8)
    {
        id: 'terminal',
        name: '终端',
        icon: '💻',
        category: APP_CATEGORIES.SYSTEM,
        description: '命令行终端模拟器',
        width: 700,
        height: 450
    },
    {
        id: 'file-manager',
        name: '文件管理器',
        icon: '📁',
        category: APP_CATEGORIES.SYSTEM,
        description: '浏览和管理文件系统',
        width: 800,
        height: 500
    },
    {
        id: 'settings',
        name: '系统设置',
        icon: '⚙️',
        category: APP_CATEGORIES.SYSTEM,
        description: '系统配置和个性化设置',
        width: 700,
        height: 500
    },
    {
        id: 'task-manager',
        name: '任务管理器',
        icon: '📊',
        category: APP_CATEGORIES.SYSTEM,
        description: '查看和管理运行中的进程',
        width: 650,
        height: 400
    },
    {
        id: 'system-monitor',
        name: '系统监控',
        icon: '📈',
        category: APP_CATEGORIES.SYSTEM,
        description: '实时监控系统资源使用情况',
        width: 600,
        height: 400
    },
    {
        id: 'disk-usage',
        name: '磁盘使用',
        icon: '💾',
        category: APP_CATEGORIES.SYSTEM,
        description: '查看磁盘空间使用情况',
        width: 600,
        height: 400
    },
    {
        id: 'network-manager',
        name: '网络管理',
        icon: '🌐',
        category: APP_CATEGORIES.SYSTEM,
        description: '网络连接配置和管理',
        width: 650,
        height: 450
    },
    {
        id: 'user-manager',
        name: '用户管理',
        icon: '👥',
        category: APP_CATEGORIES.SYSTEM,
        description: '管理系统用户和权限',
        width: 600,
        height: 400
    },
    
    // 开发工具 (9-17)
    {
        id: 'code-editor',
        name: '代码编辑器',
        icon: '📝',
        category: APP_CATEGORIES.DEVELOPMENT,
        description: '轻量级代码编辑器',
        width: 900,
        height: 600
    },
    {
        id: 'web-ide',
        name: 'Web IDE',
        icon: '🌟',
        category: APP_CATEGORIES.DEVELOPMENT,
        description: '集成开发环境',
        width: 1000,
        height: 650
    },
    {
        id: 'git-client',
        name: 'Git 客户端',
        icon: '🔀',
        category: APP_CATEGORIES.DEVELOPMENT,
        description: '版本控制管理工具',
        width: 750,
        height: 500
    },
    {
        id: 'database-manager',
        name: '数据库管理',
        icon: '🗄️',
        category: APP_CATEGORIES.DEVELOPMENT,
        description: '数据库连接和管理工具',
        width: 800,
        height: 550
    },
    {
        id: 'api-tester',
        name: 'API 测试',
        icon: '🔌',
        category: APP_CATEGORIES.DEVELOPMENT,
        description: 'REST API 调试工具',
        width: 800,
        height: 550
    },
    {
        id: 'json-viewer',
        name: 'JSON 查看器',
        icon: '📋',
        category: APP_CATEGORIES.DEVELOPMENT,
        description: 'JSON 格式化和验证工具',
        width: 700,
        height: 500
    },
    {
        id: 'regex-tester',
        name: '正则测试',
        icon: '🔍',
        category: APP_CATEGORIES.DEVELOPMENT,
        description: '正则表达式测试工具',
        width: 700,
        height: 450
    },
    {
        id: 'color-picker',
        name: '颜色选择器',
        icon: '🎨',
        category: APP_CATEGORIES.DEVELOPMENT,
        description: '颜色代码提取和转换',
        width: 500,
        height: 400
    },
    {
        id: 'base64-converter',
        name: 'Base64 转换',
        icon: '🔄',
        category: APP_CATEGORIES.DEVELOPMENT,
        description: 'Base64 编码解码工具',
        width: 600,
        height: 400
    },
    
    // 互联网 (18-26)
    {
        id: 'browser',
        name: '网页浏览器',
        icon: '🌍',
        category: APP_CATEGORIES.INTERNET,
        description: '内置网页浏览器',
        width: 1000,
        height: 700
    },
    {
        id: 'email-client',
        name: '电子邮件',
        icon: '📧',
        category: APP_CATEGORIES.INTERNET,
        description: '电子邮件客户端',
        width: 850,
        height: 600
    },
    {
        id: 'chat-app',
        name: '即时通讯',
        icon: '💬',
        category: APP_CATEGORIES.INTERNET,
        description: '在线聊天工具',
        width: 700,
        height: 500
    },
    {
        id: 'rss-reader',
        name: 'RSS 阅读器',
        icon: '📰',
        category: APP_CATEGORIES.INTERNET,
        description: '订阅和阅读 RSS 源',
        width: 750,
        height: 550
    },
    {
        id: 'download-manager',
        name: '下载管理',
        icon: '⬇️',
        category: APP_CATEGORIES.INTERNET,
        description: '文件下载管理器',
        width: 700,
        height: 450
    },
    {
        id: 'torrent-client',
        name: 'BT 下载',
        icon: '🧲',
        category: APP_CATEGORIES.INTERNET,
        description: 'BitTorrent 客户端',
        width: 750,
        height: 500
    },
    {
        id: 'ftp-client',
        name: 'FTP 客户端',
        icon: '📤',
        category: APP_CATEGORIES.INTERNET,
        description: 'FTP 文件传输工具',
        width: 800,
        height: 550
    },
    {
        id: 'remote-desktop',
        name: '远程桌面',
        icon: '🖥️',
        category: APP_CATEGORIES.INTERNET,
        description: '远程桌面连接工具',
        width: 900,
        height: 650
    },
    {
        id: 'qr-generator',
        name: '二维码生成',
        icon: '📱',
        category: APP_CATEGORIES.INTERNET,
        description: '二维码生成和扫描',
        width: 550,
        height: 450
    },
    
    // 多媒体 (27-34)
    {
        id: 'video-player',
        name: '视频播放器',
        icon: '🎬',
        category: APP_CATEGORIES.MULTIMEDIA,
        description: '本地视频播放器',
        width: 800,
        height: 550
    },
    {
        id: 'music-player',
        name: '音乐播放器',
        icon: '🎵',
        category: APP_CATEGORIES.MULTIMEDIA,
        description: '音频播放和管理',
        width: 700,
        height: 450
    },
    {
        id: 'image-viewer',
        name: '图片查看器',
        icon: '🖼️',
        category: APP_CATEGORIES.MULTIMEDIA,
        description: '图片浏览和预览',
        width: 900,
        height: 600
    },
    {
        id: 'audio-recorder',
        name: '录音机',
        icon: '🎙️',
        category: APP_CATEGORIES.MULTIMEDIA,
        description: '音频录制工具',
        width: 500,
        height: 400
    },
    {
        id: 'screen-recorder',
        name: '屏幕录制',
        icon: '📹',
        category: APP_CATEGORIES.MULTIMEDIA,
        description: '屏幕录像工具',
        width: 600,
        height: 400
    },
    {
        id: 'podcast-app',
        name: '播客应用',
        icon: '🎧',
        category: APP_CATEGORIES.MULTIMEDIA,
        description: '播客订阅和播放',
        width: 750,
        height: 500
    },
    {
        id: 'streaming-app',
        name: '流媒体',
        icon: '📺',
        category: APP_CATEGORIES.MULTIMEDIA,
        description: '在线视频流播放',
        width: 900,
        height: 600
    },
    {
        id: 'media-converter',
        name: '媒体转换',
        icon: '🔄',
        category: APP_CATEGORIES.MULTIMEDIA,
        description: '音视频格式转换',
        width: 650,
        height: 450
    },
    
    // 办公应用 (35-42)
    {
        id: 'text-editor',
        name: '文本编辑器',
        icon: '📄',
        category: APP_CATEGORIES.OFFICE,
        description: '纯文本编辑器',
        width: 700,
        height: 500
    },
    {
        id: 'word-processor',
        name: '文字处理',
        icon: '📝',
        category: APP_CATEGORIES.OFFICE,
        description: '文档编辑和处理',
        width: 900,
        height: 650
    },
    {
        id: 'spreadsheet',
        name: '电子表格',
        icon: '📊',
        category: APP_CATEGORIES.OFFICE,
        description: '表格数据处理',
        width: 900,
        height: 600
    },
    {
        id: 'presentation',
        name: '演示文稿',
        icon: '📽️',
        category: APP_CATEGORIES.OFFICE,
        description: '幻灯片制作工具',
        width: 950,
        height: 650
    },
    {
        id: 'pdf-reader',
        name: 'PDF 阅读器',
        icon: '📕',
        category: APP_CATEGORIES.OFFICE,
        description: 'PDF 文档查看器',
        width: 800,
        height: 600
    },
    {
        id: 'note-taking',
        name: '笔记应用',
        icon: '📒',
        category: APP_CATEGORIES.OFFICE,
        description: '笔记记录和整理',
        width: 700,
        height: 550
    },
    {
        id: 'calendar',
        name: '日历',
        icon: '📅',
        category: APP_CATEGORIES.OFFICE,
        description: '日程管理和提醒',
        width: 750,
        height: 550
    },
    {
        id: 'calculator',
        name: '计算器',
        icon: '🔢',
        category: APP_CATEGORIES.OFFICE,
        description: '科学计算器',
        width: 400,
        height: 500
    },
    
    // 图形图像 (43-48)
    {
        id: 'image-editor',
        name: '图像编辑',
        icon: '🎨',
        category: APP_CATEGORIES.GRAPHICS,
        description: '图片编辑和处理',
        width: 900,
        height: 650
    },
    {
        id: 'vector-editor',
        name: '矢量绘图',
        icon: '✏️',
        category: APP_CATEGORIES.GRAPHICS,
        description: '矢量图形编辑',
        width: 950,
        height: 650
    },
    {
        id: 'photo-viewer',
        name: '照片管理',
        icon: '📸',
        category: APP_CATEGORIES.GRAPHICS,
        description: '照片浏览和管理',
        width: 850,
        height: 600
    },
    {
        id: 'screenshot-tool',
        name: '截图工具',
        icon: '📷',
        category: APP_CATEGORIES.GRAPHICS,
        description: '屏幕截图和标注',
        width: 600,
        height: 400
    },
    {
        id: 'gif-maker',
        name: 'GIF 制作',
        icon: '🎞️',
        category: APP_CATEGORIES.GRAPHICS,
        description: 'GIF 动画制作工具',
        width: 700,
        height: 500
    },
    {
        id: 'font-viewer',
        name: '字体查看',
        icon: '🔤',
        category: APP_CATEGORIES.GRAPHICS,
        description: '字体预览和管理',
        width: 650,
        height: 500
    },
    
    // 教育学习 (49-53)
    {
        id: 'dictionary',
        name: '词典',
        icon: '📖',
        category: APP_CATEGORIES.EDUCATION,
        description: '多语言词典查询',
        width: 600,
        height: 450
    },
    {
        id: 'flashcards',
        name: '抽认卡',
        icon: '🃏',
        category: APP_CATEGORIES.EDUCATION,
        description: '学习卡片记忆工具',
        width: 650,
        height: 450
    },
    {
        id: 'mind-map',
        name: '思维导图',
        icon: '🧠',
        category: APP_CATEGORIES.EDUCATION,
        description: '思维导图绘制工具',
        width: 900,
        height: 600
    },
    {
        id: 'language-learning',
        name: '语言学习',
        icon: '🗣️',
        category: APP_CATEGORIES.EDUCATION,
        description: '外语学习应用',
        width: 700,
        height: 500
    },
    {
        id: 'code-learning',
        name: '编程学习',
        icon: '💻',
        category: APP_CATEGORIES.EDUCATION,
        description: '交互式编程教程',
        width: 850,
        height: 600
    },
    
    // 游戏娱乐 (54-58)
    {
        id: 'chess-game',
        name: '国际象棋',
        icon: '♟️',
        category: APP_CATEGORIES.GAMES,
        description: '经典国际象棋游戏',
        width: 600,
        height: 650
    },
    {
        id: 'puzzle-game',
        name: '拼图游戏',
        icon: '🧩',
        category: APP_CATEGORIES.GAMES,
        description: '益智拼图游戏',
        width: 550,
        height: 600
    },
    {
        id: 'card-game',
        name: '纸牌游戏',
        icon: '🃏',
        category: APP_CATEGORIES.GAMES,
        description: '经典纸牌合集',
        width: 700,
        height: 550
    },
    {
        id: 'snake-game',
        name: '贪吃蛇',
        icon: '🐍',
        category: APP_CATEGORIES.GAMES,
        description: '经典贪吃蛇游戏',
        width: 500,
        height: 550
    },
    {
        id: 'tetris-game',
        name: '俄罗斯方块',
        icon: '🧱',
        category: APP_CATEGORIES.GAMES,
        description: '经典方块消除游戏',
        width: 450,
        height: 600
    },
    
    // 实用工具 (59-65)
    {
        id: 'weather-app',
        name: '天气预报',
        icon: '🌤️',
        category: APP_CATEGORIES.UTILITIES,
        description: '实时天气信息',
        width: 600,
        height: 450
    },
    {
        id: 'clock-app',
        name: '时钟',
        icon: '⏰',
        category: APP_CATEGORIES.UTILITIES,
        description: '世界时钟和闹钟',
        width: 550,
        height: 400
    },
    {
        id: 'stopwatch',
        name: '秒表',
        icon: '⏱️',
        category: APP_CATEGORIES.UTILITIES,
        description: '精确计时器',
        width: 450,
        height: 350
    },
    {
        id: 'unit-converter',
        name: '单位转换',
        icon: '📐',
        category: APP_CATEGORIES.UTILITIES,
        description: '各种单位换算',
        width: 550,
        height: 450
    },
    {
        id: 'password-manager',
        name: '密码管理',
        icon: '🔐',
        category: APP_CATEGORIES.UTILITIES,
        description: '安全密码存储',
        width: 650,
        height: 500
    },
    {
        id: 'clipboard-manager',
        name: '剪贴板管理',
        icon: '📋',
        category: APP_CATEGORIES.UTILITIES,
        description: '剪贴板历史记录',
        width: 600,
        height: 450
    },
    {
        id: 'bookmark-manager',
        name: '书签管理',
        icon: '🔖',
        category: APP_CATEGORIES.UTILITIES,
        description: '网页书签收藏',
        width: 700,
        height: 500
    }
];

// 按类别分组应用程序
function getAppsByCategory() {
    const grouped = {};
    applications.forEach(app => {
        if (!grouped[app.category]) {
            grouped[app.category] = [];
        }
        grouped[app.category].push(app);
    });
    return grouped;
}

// 搜索应用程序
function searchApps(query) {
    const lowerQuery = query.toLowerCase();
    return applications.filter(app => 
        app.name.toLowerCase().includes(lowerQuery) ||
        app.description.toLowerCase().includes(lowerQuery) ||
        app.category.toLowerCase().includes(lowerQuery)
    );
}

// 获取应用程序详情
function getAppById(id) {
    return applications.find(app => app.id === id);
}

// 获取常用应用（前 10 个）
function getFavoriteApps() {
    return applications.slice(0, 10);
}

// 导出应用相关函数
window.Apps = {
    getAll: () => applications,
    getByCategory: getAppsByCategory,
    search: searchApps,
    getById: getAppById,
    getFavorites: getFavoriteApps,
    categories: APP_CATEGORIES
};

console.log(`Web Linux Apps loaded: ${applications.length} applications available!`);
