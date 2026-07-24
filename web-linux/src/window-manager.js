// 窗口管理器 - 管理所有窗口的创建、移动、缩放和关闭

class WindowManager {
    constructor() {
        this.windows = new Map();
        this.activeWindow = null;
        this.zIndexCounter = 100;
        this.windowContainer = null;
        this.taskbarApps = null;
        this.init();
    }
    
    init() {
        this.windowContainer = document.getElementById('window-container');
        this.taskbarApps = document.getElementById('taskbar-apps');
        
        // 绑定全局事件
        document.addEventListener('mousedown', (e) => this.handleGlobalMouseDown(e));
        document.addEventListener('keydown', (e) => this.handleGlobalKeyDown(e));
    }
    
    /**
     * 创建新窗口
     */
    createWindow(appId, options = {}) {
        const app = Apps.getById(appId);
        if (!app) {
            console.error(`Application ${appId} not found`);
            return null;
        }
        
        const windowId = generateId();
        const width = options.width || app.width || 700;
        const height = options.height || app.height || 500;
        const x = options.x || Math.random() * 200 + 100;
        const y = options.y || Math.random() * 200 + 80;
        
        const windowEl = document.createElement('div');
        windowEl.className = 'window';
        windowEl.id = windowId;
        windowEl.style.cssText = `
            width: ${width}px;
            height: ${height}px;
            left: ${x}px;
            top: ${y}px;
            z-index: ${++this.zIndexCounter};
        `;
        
        windowEl.innerHTML = `
            <div class="window-header">
                <div class="window-title">
                    <span>${app.icon}</span>
                    <span>${app.name}</span>
                </div>
                <div class="window-controls">
                    <div class="window-control minimize" title="最小化">−</div>
                    <div class="window-control maximize" title="最大化">□</div>
                    <div class="window-control close" title="关闭">×</div>
                </div>
            </div>
            <div class="window-content"></div>
        `;
        
        this.windowContainer.appendChild(windowEl);
        
        // 存储窗口信息
        const windowData = {
            id: windowId,
            appId: appId,
            app: app,
            element: windowEl,
            content: windowEl.querySelector('.window-content'),
            header: windowEl.querySelector('.window-header'),
            isMinimized: false,
            isMaximized: false,
            previousRect: null,
            createdAt: new Date()
        };
        
        this.windows.set(windowId, windowData);
        
        // 绑定窗口事件
        this.bindWindowEvents(windowData);
        
        // 添加到任务栏
        this.addTaskbarItem(windowData);
        
        // 激活窗口
        this.activateWindow(windowId);
        
        // 渲染应用内容
        this.renderAppContent(windowData);
        
        notifications.show(`已打开 ${app.name}`, 'success', 2000);
        
        return windowData;
    }
    
    /**
     * 绑定窗口事件
     */
    bindWindowEvents(windowData) {
        const { element, header, content } = windowData;
        
        // 点击激活
        element.addEventListener('mousedown', () => {
            this.activateWindow(windowData.id);
        });
        
        // 拖动窗口 - 使用节流优化
        let isDragging = false;
        let dragOffset = { x: 0, y: 0 };
        let lastDragFrame = null;
        
        header.addEventListener('mousedown', (e) => {
            if (e.target.classList.contains('window-control')) return;
            
            isDragging = true;
            dragOffset.x = e.clientX - element.offsetLeft;
            dragOffset.y = e.clientY - element.offsetTop;
            element.style.transition = 'none';
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            // 使用 requestAnimationFrame 节流
            if (lastDragFrame) return;
            
            lastDragFrame = requestAnimationFrame(() => {
                const newX = e.clientX - dragOffset.x;
                const newY = e.clientY - dragOffset.y;
                
                // 限制在屏幕范围内
                const maxX = window.innerWidth - element.offsetWidth;
                const maxY = window.innerHeight - 100; // 留出任务栏空间
                
                element.style.left = `${Math.max(0, Math.min(newX, maxX))}px`;
                element.style.top = `${Math.max(40, Math.min(newY, maxY))}px`;
                
                lastDragFrame = null;
            });
        });
        
        document.addEventListener('mouseup', () => {
            isDragging = false;
            element.style.transition = '';
            if (lastDragFrame) {
                cancelAnimationFrame(lastDragFrame);
                lastDragFrame = null;
            }
        });
        
        // 窗口控制按钮
        const closeBtn = header.querySelector('.window-control.close');
        const minimizeBtn = header.querySelector('.window-control.minimize');
        const maximizeBtn = header.querySelector('.window-control.maximize');
        
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.closeWindow(windowData.id);
        });
        
        minimizeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.minimizeWindow(windowData.id);
        });
        
        maximizeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleMaximize(windowData.id);
        });
        
        // 双击标题栏最大化
        header.addEventListener('dblclick', (e) => {
            if (!e.target.classList.contains('window-control')) {
                this.toggleMaximize(windowData.id);
            }
        });
    }
    
    /**
     * 渲染应用内容
     */
    renderAppContent(windowData) {
        const { appId, content } = windowData;
        
        switch (appId) {
            case 'terminal':
                this.renderTerminal(content);
                break;
            case 'file-manager':
                this.renderFileManager(content);
                break;
            case 'text-editor':
                this.renderTextEditor(content);
                break;
            case 'code-editor':
                this.renderCodeEditor(content);
                break;
            case 'calculator':
                this.renderCalculator(content);
                break;
            case 'settings':
                this.renderSettings(content);
                break;
            case 'system-monitor':
                this.renderSystemMonitor(content);
                break;
            case 'task-manager':
                this.renderTaskManager(content);
                break;
            case 'browser':
                this.renderBrowser(content);
                break;
            case 'note-taking':
                this.renderNoteTaking(content);
                break;
            case 'calendar':
                this.renderCalendar(content);
                break;
            case 'weather-app':
                this.renderWeatherApp(content);
                break;
            case 'json-viewer':
                this.renderJsonViewer(content);
                break;
            case 'color-picker':
                this.renderColorPicker(content);
                break;
            case 'password-manager':
                this.renderPasswordManager(content);
                break;
            case 'unit-converter':
                this.renderUnitConverter(content);
                break;
            case 'stopwatch':
                this.renderStopwatch(content);
                break;
            case 'clock-app':
                this.renderClockApp(content);
                break;
            case 'dictionary':
                this.renderDictionary(content);
                break;
            case 'base64-converter':
                this.renderBase64Converter(content);
                break;
            case 'regex-tester':
                this.renderRegexTester(content);
                break;
            case 'qr-generator':
                this.renderQrGenerator(content);
                break;
            default:
                // 默认应用内容
                content.innerHTML = `
                    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #666;">
                        <div style="font-size: 64px; margin-bottom: 20px;">${windowData.app.icon}</div>
                        <h2 style="margin-bottom: 10px;">${windowData.app.name}</h2>
                        <p>${windowData.app.description}</p>
                        <p style="margin-top: 20px; font-size: 12px; color: #999;">应用功能开发中...</p>
                    </div>
                `;
        }
    }
    
    /**
     * 激活窗口
     */
    activateWindow(windowId) {
        const windowData = this.windows.get(windowId);
        if (!windowData) return;
        
        // 更新 z-index
        windowData.element.style.zIndex = ++this.zIndexCounter;
        
        // 恢复最小化的窗口
        if (windowData.isMinimized) {
            windowData.element.classList.remove('minimized');
            windowData.isMinimized = false;
        }
        
        // 更新任务栏状态
        this.updateTaskbarActiveState(windowId);
        
        this.activeWindow = windowId;
    }
    
    /**
     * 关闭窗口
     */
    closeWindow(windowId) {
        const windowData = this.windows.get(windowId);
        if (!windowData) return;
        
        // 移除 DOM 元素
        windowData.element.remove();
        
        // 从任务栏移除
        this.removeTaskbarItem(windowId);
        
        // 从 Map 删除
        this.windows.delete(windowId);
        
        // 如果关闭的是活动窗口，更新活动窗口
        if (this.activeWindow === windowId) {
            this.activeWindow = null;
            const remainingWindows = Array.from(this.windows.values());
            if (remainingWindows.length > 0) {
                this.activateWindow(remainingWindows[remainingWindows.length - 1].id);
            }
        }
        
        notifications.show(`${windowData.app.name} 已关闭`, 'info', 1500);
    }
    
    /**
     * 最小化窗口
     */
    minimizeWindow(windowId) {
        const windowData = this.windows.get(windowId);
        if (!windowData) return;
        
        windowData.element.classList.add('hidden');
        windowData.isMinimized = true;
        
        this.updateTaskbarActiveState(windowId);
    }
    
    /**
     * 切换最大化
     */
    toggleMaximize(windowId) {
        const windowData = this.windows.get(windowId);
        if (!windowData) return;
        
        if (windowData.isMaximized) {
            // 恢复
            windowData.element.style.width = windowData.previousRect.width;
            windowData.element.style.height = windowData.previousRect.height;
            windowData.element.style.left = windowData.previousRect.left;
            windowData.element.style.top = windowData.previousRect.top;
            windowData.isMaximized = false;
        } else {
            // 最大化
            windowData.previousRect = {
                width: windowData.element.style.width,
                height: windowData.element.style.height,
                left: windowData.element.style.left,
                top: windowData.element.style.top
            };
            
            windowData.element.style.width = '100%';
            windowData.element.style.height = 'calc(100% - 85px)'; // 减去状态栏和任务栏
            windowData.element.style.left = '0';
            windowData.element.style.top = '40px'; // 顶部状态栏高度
            windowData.isMaximized = true;
        }
    }
    
    /**
     * 添加任务栏项
     */
    addTaskbarItem(windowData) {
        const taskbarItem = document.createElement('div');
        taskbarItem.className = 'taskbar-app';
        taskbarItem.id = `taskbar-${windowData.id}`;
        taskbarItem.innerHTML = `
            <span>${windowData.app.icon}</span>
            <span>${windowData.app.name}</span>
        `;
        
        taskbarItem.addEventListener('click', () => {
            if (windowData.isMinimized) {
                this.activateWindow(windowData.id);
            } else if (this.activeWindow === windowData.id) {
                this.minimizeWindow(windowData.id);
            } else {
                this.activateWindow(windowData.id);
            }
        });
        
        this.taskbarApps.appendChild(taskbarItem);
    }
    
    /**
     * 移除任务栏项
     */
    removeTaskbarItem(windowId) {
        const taskbarItem = document.getElementById(`taskbar-${windowId}`);
        if (taskbarItem) {
            taskbarItem.remove();
        }
    }
    
    /**
     * 更新任务栏活动状态
     */
    updateTaskbarActiveState(activeWindowId) {
        const allItems = this.taskbarApps.querySelectorAll('.taskbar-app');
        allItems.forEach(item => {
            item.classList.remove('active');
        });
        
        const activeItem = document.getElementById(`taskbar-${activeWindowId}`);
        if (activeItem) {
            activeItem.classList.add('active');
        }
    }
    
    /**
     * 处理全局鼠标事件
     */
    handleGlobalMouseDown(e) {
        // 点击桌面时关闭开始菜单
        const startMenu = document.getElementById('start-menu');
        const startButton = document.getElementById('start-button');
        
        if (!startMenu.contains(e.target) && !startButton.contains(e.target)) {
            startMenu.classList.add('hidden');
        }
    }
    
    /**
     * 处理全局键盘事件
     */
    handleGlobalKeyDown(e) {
        // Alt+F4 关闭窗口
        if (e.altKey && e.key === 'F4') {
            if (this.activeWindow) {
                this.closeWindow(this.activeWindow);
            }
        }
        
        // Ctrl+W 关闭窗口
        if (e.ctrlKey && e.key === 'w') {
            if (this.activeWindow) {
                this.closeWindow(this.activeWindow);
            }
        }
    }
    
    /**
     * 获取所有窗口
     */
    getAllWindows() {
        return Array.from(this.windows.values());
    }
    
    /**
     * 根据应用 ID 查找窗口
     */
    findWindowsByAppId(appId) {
        return Array.from(this.windows.values()).filter(w => w.appId === appId);
    }
}

// 创建全局窗口管理器实例
window.wm = new WindowManager();

console.log('Window Manager initialized!');
