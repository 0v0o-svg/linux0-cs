// 工具函数

/**
 * 格式化日期时间
 */
function formatDateTime(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    
    return {
        full: `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`,
        time: `${hours}:${minutes}`,
        date: `${year}-${month}-${day}`
    };
}

/**
 * 生成唯一 ID
 */
function generateId() {
    return 'id-' + Math.random().toString(36).substr(2, 9);
}

/**
 * 获取元素在视口中的位置
 */
function getElementPosition(element) {
    const rect = element.getBoundingClientRect();
    return {
        x: rect.left + window.scrollX,
        y: rect.top + window.scrollY,
        width: rect.width,
        height: rect.height
    };
}

/**
 * 限制数值在指定范围内
 */
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

/**
 * 防抖函数
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * 节流函数
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * 模拟文件系统
 */
class VirtualFileSystem {
    constructor() {
        this.root = {
            type: 'directory',
            children: {
                'home': {
                    type: 'directory',
                    children: {
                        'user': {
                            type: 'directory',
                            children: {
                                'Documents': { type: 'directory', children: {} },
                                'Downloads': { type: 'directory', children: {} },
                                'Pictures': { type: 'directory', children: {} },
                                'Music': { type: 'directory', children: {} },
                                'Videos': { type: 'directory', children: {} },
                                'Desktop': { type: 'directory', children: {} }
                            }
                        }
                    }
                },
                'etc': { type: 'directory', children: {} },
                'var': { type: 'directory', children: {} },
                'tmp': { type: 'directory', children: {} },
                'bin': { type: 'directory', children: {} },
                'usr': { type: 'directory', children: {} }
            }
        };
        this.currentPath = '/home/user';
    }
    
    resolvePath(path) {
        if (path === '/') return this.root;
        
        const parts = path.split('/').filter(p => p);
        let current = this.root;
        
        for (const part of parts) {
            if (current.type !== 'directory' || !current.children[part]) {
                return null;
            }
            current = current.children[part];
        }
        
        return current;
    }
    
    listDirectory(path) {
        const dir = this.resolvePath(path);
        if (!dir || dir.type !== 'directory') {
            return null;
        }
        
        return Object.keys(dir.children).map(name => ({
            name,
            type: dir.children[name].type
        }));
    }
    
    createFile(path, content = '') {
        const parts = path.split('/').filter(p => p);
        const fileName = parts.pop();
        const dirPath = '/' + parts.join('/');
        const dir = this.resolvePath(dirPath);
        
        if (!dir || dir.type !== 'directory') {
            return false;
        }
        
        dir.children[fileName] = {
            type: 'file',
            content
        };
        
        return true;
    }
    
    readFile(path) {
        const file = this.resolvePath(path);
        if (!file || file.type !== 'file') {
            return null;
        }
        
        return file.content;
    }
    
    writeFile(path, content) {
        const file = this.resolvePath(path);
        if (!file || file.type !== 'file') {
            return false;
        }
        
        file.content = content;
        return true;
    }
    
    deletePath(path) {
        const parts = path.split('/').filter(p => p);
        const itemName = parts.pop();
        const dirPath = '/' + parts.join('/');
        const dir = this.resolvePath(dirPath);
        
        if (!dir || dir.type !== 'directory') {
            return false;
        }
        
        delete dir.children[itemName];
        return true;
    }
}

// 创建全局虚拟文件系统实例
window.vfs = new VirtualFileSystem();

/**
 * 本地存储管理
 */
const Storage = {
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem('web-linux-' + key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            return defaultValue;
        }
    },
    
    set(key, value) {
        try {
            localStorage.setItem('web-linux-' + key, JSON.stringify(value));
            return true;
        } catch (e) {
            return false;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem('web-linux-' + key);
            return true;
        } catch (e) {
            return false;
        }
    },
    
    clear() {
        try {
            const keys = Object.keys(localStorage).filter(k => k.startsWith('web-linux-'));
            keys.forEach(k => localStorage.removeItem(k));
            return true;
        } catch (e) {
            return false;
        }
    }
};

window.Storage = Storage;

/**
 * 通知系统
 */
class NotificationSystem {
    constructor() {
        this.container = null;
        this.init();
    }
    
    init() {
        this.container = document.createElement('div');
        this.container.id = 'notification-container';
        this.container.style.cssText = `
            position: fixed;
            top: 50px;
            right: 20px;
            z-index: 10000;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        document.body.appendChild(this.container);
    }
    
    show(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const colors = {
            info: '#667eea',
            success: '#27c93f',
            warning: '#ffbd2e',
            error: '#ff5f56'
        };
        
        const icons = {
            info: 'ℹ️',
            success: '✅',
            warning: '⚠️',
            error: '❌'
        };
        
        notification.style.cssText = `
            padding: 15px 20px;
            background: ${colors[type] || colors.info};
            color: white;
            border-radius: 8px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
            animation: slideIn 0.3s ease;
            min-width: 250px;
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        
        notification.innerHTML = `
            <span>${icons[type] || icons.info}</span>
            <span>${message}</span>
        `;
        
        this.container.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }
}

window.notifications = new NotificationSystem();

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('Web Linux Utils loaded successfully!');
