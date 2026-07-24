// 主程序入口 - 初始化系统并启动桌面环境

document.addEventListener('DOMContentLoaded', () => {
    console.log('🐧 Web Linux System Starting...');
    
    // 初始化系统组件
    initClock();
    initDesktopIcons();
    initStartMenu();
    initTaskbar();
    initSystemMonitor();
    bindEvents();
    
    console.log('✅ Web Linux System Ready!');
    console.log(`📦 ${Apps.getAll().length} applications loaded`);
    
    // 显示欢迎消息
    setTimeout(() => {
        notifications.show('欢迎使用 Web Linux！', 'success', 3000);
    }, 500);
});

/**
 * 初始化时钟
 */
function initClock() {
    function updateClock() {
        const now = new Date();
        const timeStr = formatDateTime(now);
        
        // 更新顶部状态栏时钟
        const topClock = document.getElementById('clock');
        if (topClock) {
            topClock.textContent = timeStr.full;
        }
        
        // 更新任务栏时钟
        const taskbarTime = document.getElementById('taskbar-time');
        if (taskbarTime) {
            taskbarTime.textContent = timeStr.time;
        }
    }
    
    updateClock();
    setInterval(updateClock, 1000);
}

/**
 * 初始化桌面图标
 */
function initDesktopIcons() {
    const desktopIconsContainer = document.getElementById('desktop-icons');
    if (!desktopIconsContainer) return;
    
    // 使用文档片段优化 DOM 操作
    const fragment = document.createDocumentFragment();
    
    // 获取常用应用作为桌面图标
    const favoriteApps = Apps.getFavorites();
    
    favoriteApps.forEach(app => {
        const iconEl = document.createElement('div');
        iconEl.className = 'desktop-icon';
        iconEl.innerHTML = `
            <div class="icon">${app.icon}</div>
            <div class="label">${app.name}</div>
        `;
        
        // 双击打开应用
        iconEl.addEventListener('dblclick', () => {
            wm.createWindow(app.id);
        });
        
        // 单击选中
        iconEl.addEventListener('click', (e) => {
            e.stopPropagation();
            document.querySelectorAll('.desktop-icon').forEach(icon => {
                icon.style.background = '';
            });
            iconEl.style.background = 'rgba(255, 255, 255, 0.3)';
        });
        
        fragment.appendChild(iconEl);
    });
    
    desktopIconsContainer.appendChild(fragment);
}

/**
 * 初始化开始菜单
 */
function initStartMenu() {
    const startButton = document.getElementById('start-button');
    const startMenu = document.getElementById('start-menu');
    const appSearchInput = document.getElementById('app-search');
    const startMenuAppList = document.getElementById('start-menu-app-list');
    
    if (!startButton || !startMenu) return;
    
    // 点击开始按钮切换菜单
    startButton.addEventListener('click', (e) => {
        e.stopPropagation();
        startMenu.classList.toggle('hidden');
        if (!startMenu.classList.contains('hidden')) {
            appSearchInput?.focus();
            renderStartMenuApps(Apps.getAll());
        }
    });
    
    // 搜索应用
    if (appSearchInput) {
        appSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            if (query.length === 0) {
                renderStartMenuApps(Apps.getAll());
            } else {
                const filtered = Apps.search(query);
                renderStartMenuApps(filtered);
            }
        });
    }
    
    // 渲染应用列表
    function renderStartMenuApps(apps) {
        if (!startMenuAppList) return;
        
        startMenuAppList.innerHTML = '';
        
        // 按类别分组
        const grouped = {};
        apps.forEach(app => {
            if (!grouped[app.category]) {
                grouped[app.category] = [];
            }
            grouped[app.category].push(app);
        });
        
        // 渲染每个类别
        Object.entries(grouped).forEach(([category, categoryApps]) => {
            const categoryHeader = document.createElement('div');
            categoryHeader.style.cssText = 'font-size: 12px; color: #667eea; font-weight: bold; margin: 10px 0 5px 0; padding-left: 10px;';
            categoryHeader.textContent = category;
            startMenuAppList.appendChild(categoryHeader);
            
            categoryApps.forEach(app => {
                const appEl = document.createElement('div');
                appEl.className = 'start-menu-app';
                appEl.innerHTML = `
                    <span class="app-icon">${app.icon}</span>
                    <span class="app-name">${app.name}</span>
                `;
                
                appEl.addEventListener('click', () => {
                    wm.createWindow(app.id);
                    startMenu.classList.add('hidden');
                });
                
                startMenuAppList.appendChild(appEl);
            });
        });
    }
    
    // 关机、重启、设置按钮
    document.getElementById('shutdown-btn')?.addEventListener('click', () => {
        if (confirm('确定要关闭系统吗？')) {
            document.body.innerHTML = `
                <div style="display: flex; justify-content: center; align-items: center; height: 100vh; background: #000; color: white; flex-direction: column;">
                    <div style="font-size: 72px; margin-bottom: 20px;">⭕</div>
                    <h1>系统已关闭</h1>
                    <p style="margin-top: 20px; color: #666;">请刷新页面重新启动</p>
                </div>
            `;
        }
    });
    
    document.getElementById('restart-btn')?.addEventListener('click', () => {
        if (confirm('确定要重启系统吗？')) {
            location.reload();
        }
    });
    
    document.getElementById('settings-btn')?.addEventListener('click', () => {
        wm.createWindow('settings');
        startMenu.classList.add('hidden');
    });
}

/**
 * 初始化任务栏
 */
function initTaskbar() {
    // 任务栏右键菜单等功能可以在这里添加
}

/**
 * 初始化系统监控
 */
function initSystemMonitor() {
    // 使用 requestAnimationFrame 优化更新频率
    let lastUpdate = 0;
    const updateInterval = 5000; // 5 秒
    
    function updateSystemStats(timestamp) {
        if (!lastUpdate || timestamp - lastUpdate >= updateInterval) {
            const cpuUsage = document.getElementById('cpu-usage');
            const memoryUsage = document.getElementById('memory-usage');
            
            if (cpuUsage) {
                // 生成随机但合理的 CPU 使用率
                const cpu = Math.floor(Math.random() * 30) + 5;
                cpuUsage.textContent = `CPU: ${cpu}%`;
            }
            
            if (memoryUsage) {
                // 生成随机但合理的内存使用率
                const mem = Math.floor(Math.random() * 20) + 30;
                memoryUsage.textContent = `内存：${mem}%`;
            }
            
            lastUpdate = timestamp;
        }
        
        requestAnimationFrame(updateSystemStats);
    }
    
    requestAnimationFrame(updateSystemStats);
}

/**
 * 绑定全局事件
 */
function bindEvents() {
    // 阻止桌面图标的默认拖拽行为
    document.addEventListener('dragstart', (e) => {
        e.preventDefault();
    });
    
    // 桌面右键菜单
    document.getElementById('desktop')?.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        // 可以添加自定义右键菜单
        console.log('Desktop right-click at:', e.clientX, e.clientY);
    });
    
    // 窗口拖动时防止文本选择
    document.addEventListener('mousemove', () => {
        const windows = document.querySelectorAll('.window');
        windows.forEach(window => {
            window.style.userSelect = 'none';
        });
    });
}

/**
 * 应用内容渲染函数集合
 */
Object.assign(WindowManager.prototype, {
    // 终端模拟器
    renderTerminal(content) {
        content.innerHTML = `
            <div class="terminal" id="terminal-output">
                <div>Welcome to Web Linux Terminal v1.0</div>
                <div>Type 'help' for available commands.</div>
                <br>
                <div class="terminal-input-line">
                    <span class="terminal-prompt">user@weblinux:~$</span>
                    <input type="text" class="terminal-input" autofocus>
                </div>
            </div>
        `;
        
        const terminalOutput = content.querySelector('#terminal-output');
        const terminalInput = content.querySelector('.terminal-input');
        const commandHistory = [];
        let historyIndex = -1;
        
        terminalInput?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const command = terminalInput.value.trim();
                if (command) {
                    commandHistory.push(command);
                    historyIndex = commandHistory.length;
                    
                    // 添加命令到输出
                    const cmdLine = document.createElement('div');
                    cmdLine.innerHTML = `<span class="terminal-prompt">user@weblinux:~$</span> ${command}`;
                    terminalOutput.insertBefore(cmdLine, terminalOutput.lastElementChild);
                    
                    // 执行命令
                    const output = executeTerminalCommand(command);
                    if (output) {
                        const outputLine = document.createElement('div');
                        outputLine.textContent = output;
                        outputLine.style.color = '#ccc';
                        terminalOutput.insertBefore(outputLine, terminalOutput.lastElementChild);
                    }
                    
                    terminalInput.value = '';
                    terminalOutput.scrollTop = terminalOutput.scrollHeight;
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (historyIndex > 0) {
                    historyIndex--;
                    terminalInput.value = commandHistory[historyIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (historyIndex < commandHistory.length - 1) {
                    historyIndex++;
                    terminalInput.value = commandHistory[historyIndex];
                } else {
                    historyIndex = commandHistory.length;
                    terminalInput.value = '';
                }
            }
        });
        
        function executeTerminalCommand(cmd) {
            const parts = cmd.split(' ');
            const command = parts[0].toLowerCase();
            const args = parts.slice(1);
            
            switch (command) {
                case 'help':
                    return 'Available commands: help, ls, cd, pwd, echo, clear, date, whoami, uname, cat, mkdir, touch, rm';
                case 'ls':
                    const path = args[0] || '.';
                    const files = window.vfs.listDirectory(path === '.' ? window.vfs.currentPath : path);
                    if (files) {
                        return files.map(f => `${f.type === 'directory' ? '📁' : '📄'} ${f.name}`).join('\n');
                    }
                    return `ls: cannot access '${path}': No such file or directory`;
                case 'pwd':
                    return window.vfs.currentPath;
                case 'cd':
                    const newPath = args[0];
                    if (!newPath || newPath === '~') {
                        window.vfs.currentPath = '/home/user';
                    } else if (newPath === '..') {
                        window.vfs.currentPath = window.vfs.currentPath.split('/').slice(0, -1).join('/') || '/';
                    } else if (newPath.startsWith('/')) {
                        if (window.vfs.resolvePath(newPath)) {
                            window.vfs.currentPath = newPath;
                        } else {
                            return `cd: ${newPath}: No such file or directory`;
                        }
                    }
                    return '';
                case 'echo':
                    return args.join(' ');
                case 'date':
                    return new Date().toString();
                case 'whoami':
                    return 'user';
                case 'uname':
                    return args.includes('-a') ? 'WebLinux 1.0 x86_64 JavaScript Engine' : 'WebLinux';
                case 'clear':
                    terminalOutput.innerHTML = '<div class="terminal-input-line"><span class="terminal-prompt">user@weblinux:~$</span><input type="text" class="terminal-input" autofocus></div>';
                    terminalOutput.querySelector('.terminal-input').focus();
                    return null;
                case 'cat':
                    if (args[0]) {
                        const content = window.vfs.readFile(args[0]);
                        return content !== null ? content : `cat: ${args[0]}: No such file`;
                    }
                    return 'cat: missing operand';
                case 'mkdir':
                    if (args[0]) {
                        window.vfs.createFile(args[0] + '/.dir');
                        return '';
                    }
                    return 'mkdir: missing operand';
                case 'touch':
                    if (args[0]) {
                        window.vfs.createFile(args[0], '');
                        return '';
                    }
                    return 'touch: missing operand';
                default:
                    return `Command not found: ${command}. Type 'help' for available commands.`;
            }
        }
        
        // 保持输入框聚焦
        terminalOutput.addEventListener('click', () => {
            terminalInput?.focus();
        });
    },
    
    // 文件管理器
    renderFileManager(content) {
        content.innerHTML = `
            <div class="file-manager">
                <div class="file-toolbar">
                    <button onclick="alert('后退功能开发中')">⬅️</button>
                    <button onclick="alert('前进功能开发中')">➡️</button>
                    <button onclick="alert('向上一级')">⬆️</button>
                    <input type="text" class="file-path" value="/home/user" readonly>
                    <button onclick="alert('刷新')">🔄</button>
                </div>
                <div class="file-list" id="file-list"></div>
            </div>
        `;
        
        const fileList = content.querySelector('#file-list');
        const currentPath = '/home/user';
        const files = window.vfs.listDirectory(currentPath);
        
        if (files) {
            files.forEach(file => {
                const fileItem = document.createElement('div');
                fileItem.className = 'file-item';
                fileItem.innerHTML = `
                    <span class="file-icon">${file.type === 'directory' ? '📁' : '📄'}</span>
                    <span class="file-name">${file.name}</span>
                `;
                
                fileItem.addEventListener('dblclick', () => {
                    if (file.type === 'directory') {
                        alert(`进入目录：${file.name}`);
                    } else {
                        alert(`打开文件：${file.name}`);
                    }
                });
                
                fileList.appendChild(fileItem);
            });
        }
    },
    
    // 文本编辑器
    renderTextEditor(content) {
        content.innerHTML = `
            <div style="display: flex; flex-direction: column; height: 100%;">
                <div style="padding: 10px; border-bottom: 1px solid #ddd; display: flex; gap: 10px;">
                    <button onclick="alert('新建')">📄 新建</button>
                    <button onclick="alert('打开')">📂 打开</button>
                    <button onclick="alert('保存')">💾 保存</button>
                </div>
                <textarea style="flex: 1; padding: 15px; border: none; outline: none; resize: none; font-family: monospace;" placeholder="在此输入文本..."></textarea>
            </div>
        `;
    },
    
    // 代码编辑器
    renderCodeEditor(content) {
        content.innerHTML = `
            <div style="display: flex; flex-direction: column; height: 100%;">
                <div style="padding: 10px; border-bottom: 1px solid #ddd; display: flex; gap: 10px; align-items: center;">
                    <select style="padding: 5px;">
                        <option>JavaScript</option>
                        <option>Python</option>
                        <option>HTML</option>
                        <option>CSS</option>
                        <option>Java</option>
                    </select>
                    <button onclick="alert('运行代码')">▶️ 运行</button>
                </div>
                <textarea style="flex: 1; padding: 15px; border: none; outline: none; resize: none; font-family: 'Courier New', monospace; background: #1e1e1e; color: #d4d4d4;" placeholder="// 在此编写代码..."></textarea>
            </div>
        `;
    },
    
    // 计算器
    renderCalculator(content) {
        content.innerHTML = `
            <div style="display: flex; flex-direction: column; height: 100%; max-width: 300px; margin: 0 auto;">
                <input type="text" id="calc-display" style="width: 100%; padding: 20px; font-size: 24px; text-align: right; border: 1px solid #ddd; margin-bottom: 10px;" value="0" readonly>
                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; flex: 1;">
                    <button onclick="calcInput('C')" style="padding: 20px; font-size: 18px;">C</button>
                    <button onclick="calcInput('(')" style="padding: 20px; font-size: 18px;">(</button>
                    <button onclick="calcInput(')')" style="padding: 20px; font-size: 18px;">)</button>
                    <button onclick="calcInput('/')" style="padding: 20px; font-size: 18px;">÷</button>
                    <button onclick="calcInput('7')" style="padding: 20px; font-size: 18px;">7</button>
                    <button onclick="calcInput('8')" style="padding: 20px; font-size: 18px;">8</button>
                    <button onclick="calcInput('9')" style="padding: 20px; font-size: 18px;">9</button>
                    <button onclick="calcInput('*')" style="padding: 20px; font-size: 18px;">×</button>
                    <button onclick="calcInput('4')" style="padding: 20px; font-size: 18px;">4</button>
                    <button onclick="calcInput('5')" style="padding: 20px; font-size: 18px;">5</button>
                    <button onclick="calcInput('6')" style="padding: 20px; font-size: 18px;">6</button>
                    <button onclick="calcInput('-')" style="padding: 20px; font-size: 18px;">−</button>
                    <button onclick="calcInput('1')" style="padding: 20px; font-size: 18px;">1</button>
                    <button onclick="calcInput('2')" style="padding: 20px; font-size: 18px;">2</button>
                    <button onclick="calcInput('3')" style="padding: 20px; font-size: 18px;">3</button>
                    <button onclick="calcInput('+')" style="padding: 20px; font-size: 18px;">+</button>
                    <button onclick="calcInput('0')" style="padding: 20px; font-size: 18px;">0</button>
                    <button onclick="calcInput('.')" style="padding: 20px; font-size: 18px;">.</button>
                    <button onclick="calcInput('=')" style="padding: 20px; font-size: 18px; background: #667eea; color: white;">=</button>
                    <button onclick="calcInput('%')" style="padding: 20px; font-size: 18px;">%</button>
                </div>
            </div>
        `;
        
        window.calcInput = function(val) {
            const display = content.querySelector('#calc-display');
            if (val === 'C') {
                display.value = '0';
            } else if (val === '=') {
                try {
                    display.value = eval(display.value);
                } catch {
                    display.value = 'Error';
                }
            } else {
                if (display.value === '0' && val !== '.') {
                    display.value = val;
                } else {
                    display.value += val;
                }
            }
        };
    },
    
    // 系统设置
    renderSettings(content) {
        content.innerHTML = `
            <div style="display: flex; height: 100%;">
                <div style="width: 200px; border-right: 1px solid #ddd; padding: 15px;">
                    <div style="padding: 10px; cursor: pointer; background: #667eea; color: white; border-radius: 5px; margin-bottom: 5px;">🎨 个性化</div>
                    <div style="padding: 10px; cursor: pointer; border-radius: 5px;">🔊 声音</div>
                    <div style="padding: 10px; cursor: pointer; border-radius: 5px;">📶 网络</div>
                    <div style="padding: 10px; cursor: pointer; border-radius: 5px;">🔒 隐私</div>
                    <div style="padding: 10px; cursor: pointer; border-radius: 5px;">📦 更新</div>
                    <div style="padding: 10px; cursor: pointer; border-radius: 5px;">ℹ️ 关于</div>
                </div>
                <div style="flex: 1; padding: 20px;">
                    <h2>个性化设置</h2>
                    <p style="color: #666; margin-top: 10px;">自定义您的桌面外观和体验</p>
                    <div style="margin-top: 20px;">
                        <label style="display: block; margin-bottom: 10px;">
                            <strong>桌面壁纸</strong>
                            <select style="width: 100%; padding: 10px; margin-top: 5px;">
                                <option>渐变紫</option>
                                <option>海洋蓝</option>
                                <option>日落橙</option>
                                <option>森林绿</option>
                            </select>
                        </label>
                        <label style="display: block; margin-top: 15px;">
                            <strong>主题颜色</strong>
                            <input type="color" value="#667eea" style="width: 100%; height: 40px; margin-top: 5px;">
                        </label>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 系统监控
    renderSystemMonitor(content) {
        content.innerHTML = `
            <div style="padding: 20px;">
                <h2 style="margin-bottom: 20px;">系统资源监控</h2>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                    <div style="padding: 20px; background: #f0f0f0; border-radius: 10px;">
                        <h3>CPU 使用率</h3>
                        <div id="monitor-cpu" style="font-size: 36px; color: #667eea; margin: 15px 0;">0%</div>
                        <div style="height: 10px; background: #ddd; border-radius: 5px;">
                            <div id="monitor-cpu-bar" style="height: 100%; width: 0%; background: #667eea; border-radius: 5px; transition: width 0.5s;"></div>
                        </div>
                    </div>
                    <div style="padding: 20px; background: #f0f0f0; border-radius: 10px;">
                        <h3>内存使用</h3>
                        <div id="monitor-mem" style="font-size: 36px; color: #27c93f; margin: 15px 0;">0%</div>
                        <div style="height: 10px; background: #ddd; border-radius: 5px;">
                            <div id="monitor-mem-bar" style="height: 100%; width: 0%; background: #27c93f; border-radius: 5px; transition: width 0.5s;"></div>
                        </div>
                    </div>
                    <div style="padding: 20px; background: #f0f0f0; border-radius: 10px;">
                        <h3>磁盘使用</h3>
                        <div style="font-size: 36px; color: #ffbd2e; margin: 15px 0;">45%</div>
                        <div style="height: 10px; background: #ddd; border-radius: 5px;">
                            <div style="height: 100%; width: 45%; background: #ffbd2e; border-radius: 5px;"></div>
                        </div>
                    </div>
                    <div style="padding: 20px; background: #f0f0f0; border-radius: 10px;">
                        <h3>网络活动</h3>
                        <div style="font-size: 24px; color: #764ba2; margin: 15px 0;">
                            ⬆️ 1.2 MB/s<br>
                            ⬇️ 3.5 MB/s
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // 实时更新监控数据
        setInterval(() => {
            const cpuBar = content.querySelector('#monitor-cpu-bar');
            const cpuText = content.querySelector('#monitor-cpu');
            const memBar = content.querySelector('#monitor-mem-bar');
            const memText = content.querySelector('#monitor-mem');
            
            if (cpuBar && cpuText) {
                const cpu = Math.floor(Math.random() * 40) + 10;
                cpuBar.style.width = cpu + '%';
                cpuText.textContent = cpu + '%';
            }
            
            if (memBar && memText) {
                const mem = Math.floor(Math.random() * 20) + 40;
                memBar.style.width = mem + '%';
                memText.textContent = mem + '%';
            }
        }, 2000);
    },
    
    // 任务管理器
    renderTaskManager(content) {
        content.innerHTML = `
            <div style="padding: 20px; height: 100%; overflow-y: auto;">
                <h2 style="margin-bottom: 20px;">任务管理器</h2>
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background: #f0f0f0;">
                            <th style="padding: 10px; text-align: left;">进程名</th>
                            <th style="padding: 10px;">PID</th>
                            <th style="padding: 10px;">CPU</th>
                            <th style="padding: 10px;">内存</th>
                            <th style="padding: 10px;">状态</th>
                        </tr>
                    </thead>
                    <tbody id="task-list">
                        <tr>
                            <td style="padding: 10px;">Web Browser</td>
                            <td style="padding: 10px;">1001</td>
                            <td style="padding: 10px;">12%</td>
                            <td style="padding: 10px;">256 MB</td>
                            <td style="padding: 10px;">运行中</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px;">System Monitor</td>
                            <td style="padding: 10px;">1002</td>
                            <td style="padding: 10px;">3%</td>
                            <td style="padding: 10px;">64 MB</td>
                            <td style="padding: 10px;">运行中</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px;">File Manager</td>
                            <td style="padding: 10px;">1003</td>
                            <td style="padding: 10px;">1%</td>
                            <td style="padding: 10px;">32 MB</td>
                            <td style="padding: 10px;">运行中</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    },
    
    // 浏览器
    renderBrowser(content) {
        content.innerHTML = `
            <div style="display: flex; flex-direction: column; height: 100%;">
                <div style="padding: 10px; border-bottom: 1px solid #ddd; display: flex; gap: 10px; align-items: center;">
                    <button>⬅️</button>
                    <button>➡️</button>
                    <button>🔄</button>
                    <input type="text" value="https://www.example.com" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 20px;">
                    <button>⭐</button>
                </div>
                <iframe src="about:blank" style="flex: 1; border: none; background: white;"></iframe>
            </div>
        `;
    },
    
    // 笔记应用
    renderNoteTaking(content) {
        content.innerHTML = `
            <div style="display: flex; height: 100%;">
                <div style="width: 200px; border-right: 1px solid #ddd; padding: 15px; overflow-y: auto;">
                    <button style="width: 100%; padding: 10px; background: #667eea; color: white; border: none; border-radius: 5px; margin-bottom: 15px;">+ 新建笔记</button>
                    <div style="padding: 10px; background: #f0f0f0; border-radius: 5px; margin-bottom: 10px; cursor: pointer;">工作待办</div>
                    <div style="padding: 10px; border-radius: 5px; margin-bottom: 10px; cursor: pointer;">学习笔记</div>
                    <div style="padding: 10px; border-radius: 5px; cursor: pointer;">购物清单</div>
                </div>
                <div style="flex: 1; padding: 20px;">
                    <input type="text" placeholder="笔记标题" style="width: 100%; padding: 10px; font-size: 18px; border: none; border-bottom: 1px solid #ddd; margin-bottom: 15px; outline: none;">
                    <textarea style="width: 100%; height: calc(100% - 60px); padding: 15px; border: none; outline: none; resize: none;" placeholder="在此记录你的想法..."></textarea>
                </div>
            </div>
        `;
    },
    
    // 日历
    renderCalendar(content) {
        const now = new Date();
        const month = now.getMonth();
        const year = now.getFullYear();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
        
        let daysHtml = '';
        for (let i = 0; i < firstDay; i++) {
            daysHtml += '<div></div>';
        }
        for (let day = 1; day <= daysInMonth; day++) {
            const isToday = day === now.getDate() ? 'style="background: #667eea; color: white; border-radius: 50%;"' : '';
            daysHtml += `<div style="padding: 10px; text-align: center; cursor: pointer;" ${isToday}>${day}</div>`;
        }
        
        content.innerHTML = `
            <div style="padding: 20px;">
                <h2 style="text-align: center; margin-bottom: 20px;">${year}年 ${months[month]}</h2>
                <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px;">
                    <div style="padding: 10px; text-align: center; font-weight: bold;">日</div>
                    <div style="padding: 10px; text-align: center; font-weight: bold;">一</div>
                    <div style="padding: 10px; text-align: center; font-weight: bold;">二</div>
                    <div style="padding: 10px; text-align: center; font-weight: bold;">三</div>
                    <div style="padding: 10px; text-align: center; font-weight: bold;">四</div>
                    <div style="padding: 10px; text-align: center; font-weight: bold;">五</div>
                    <div style="padding: 10px; text-align: center; font-weight: bold;">六</div>
                    ${daysHtml}
                </div>
            </div>
        `;
    },
    
    // 天气应用
    renderWeatherApp(content) {
        content.innerHTML = `
            <div style="padding: 30px; text-align: center;">
                <h2>北京天气预报</h2>
                <div style="font-size: 72px; margin: 20px 0;">⛅</div>
                <div style="font-size: 48px; margin: 10px 0;">25°C</div>
                <p style="color: #666;">多云转晴 | 湿度：45% | 风速：12 km/h</p>
                <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin-top: 30px;">
                    <div style="padding: 15px; background: #f0f0f0; border-radius: 10px;">
                        <div>周一</div>
                        <div style="font-size: 24px;">☀️</div>
                        <div>28°C</div>
                    </div>
                    <div style="padding: 15px; background: #f0f0f0; border-radius: 10px;">
                        <div>周二</div>
                        <div style="font-size: 24px;">⛅</div>
                        <div>26°C</div>
                    </div>
                    <div style="padding: 15px; background: #f0f0f0; border-radius: 10px;">
                        <div>周三</div>
                        <div style="font-size: 24px;">🌧️</div>
                        <div>22°C</div>
                    </div>
                    <div style="padding: 15px; background: #f0f0f0; border-radius: 10px;">
                        <div>周四</div>
                        <div style="font-size: 24px;">☀️</div>
                        <div>27°C</div>
                    </div>
                    <div style="padding: 15px; background: #f0f0f0; border-radius: 10px;">
                        <div>周五</div>
                        <div style="font-size: 24px;">⛅</div>
                        <div>25°C</div>
                    </div>
                </div>
            </div>
        `;
    },
    
    // JSON 查看器
    renderJsonViewer(content) {
        content.innerHTML = `
            <div style="display: flex; flex-direction: column; height: 100%;">
                <div style="padding: 10px; border-bottom: 1px solid #ddd;">
                    <button onclick="alert('格式化成功')">✨ 格式化</button>
                    <button onclick="alert('验证通过')">✓ 验证</button>
                    <button onclick="alert('已复制')">📋 复制</button>
                </div>
                <textarea style="flex: 1; padding: 15px; border: none; outline: none; resize: none; font-family: monospace; background: #1e1e1e; color: #d4d4d4;" placeholder='{"key": "value"}'></textarea>
            </div>
        `;
    },
    
    // 颜色选择器
    renderColorPicker(content) {
        content.innerHTML = `
            <div style="padding: 30px; text-align: center;">
                <input type="color" value="#667eea" style="width: 200px; height: 200px; border: none; cursor: pointer;" onchange="updateColor(this.value)">
                <div style="margin-top: 20px;">
                    <p><strong>HEX:</strong> <span id="hex-value">#667eea</span></p>
                    <p><strong>RGB:</strong> <span id="rgb-value">rgb(102, 126, 234)</span></p>
                    <p><strong>HSL:</strong> <span id="hsl-value">hsl(229, 76%, 66%)</span></p>
                </div>
            </div>
        `;
        
        window.updateColor = function(hex) {
            document.getElementById('hex-value').textContent = hex;
            // 简化转换
            document.getElementById('rgb-value').textContent = 'rgb(计算中...)';
        };
    },
    
    // 密码管理器
    renderPasswordManager(content) {
        content.innerHTML = `
            <div style="padding: 20px;">
                <h2>密码管理器</h2>
                <button style="padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px; margin: 15px 0;">+ 添加密码</button>
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    <thead>
                        <tr style="background: #f0f0f0;">
                            <th style="padding: 10px; text-align: left;">网站</th>
                            <th style="padding: 10px; text-align: left;">用户名</th>
                            <th style="padding: 10px; text-align: left;">密码</th>
                            <th style="padding: 10px;">操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="padding: 10px;">github.com</td>
                            <td style="padding: 10px;">user@example.com</td>
                            <td style="padding: 10px;">••••••••</td>
                            <td style="padding: 10px;"><button>复制</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    },
    
    // 单位转换器
    renderUnitConverter(content) {
        content.innerHTML = `
            <div style="padding: 30px;">
                <h2>单位转换器</h2>
                <div style="margin-top: 20px;">
                    <select style="padding: 10px; width: 200px;">
                        <option>长度</option>
                        <option>重量</option>
                        <option>温度</option>
                        <option>面积</option>
                        <option>体积</option>
                    </select>
                </div>
                <div style="display: flex; gap: 20px; align-items: center; margin-top: 30px;">
                    <input type="number" value="1" style="padding: 15px; width: 150px; font-size: 18px;">
                    <select style="padding: 15px;">
                        <option>米</option>
                        <option>千米</option>
                        <option>厘米</option>
                        <option>英尺</option>
                        <option>英寸</option>
                    </select>
                    <span>=</span>
                    <input type="number" value="100" style="padding: 15px; width: 150px; font-size: 18px;" readonly>
                    <select style="padding: 15px;">
                        <option>厘米</option>
                        <option>米</option>
                        <option>千米</option>
                        <option>英尺</option>
                        <option>英寸</option>
                    </select>
                </div>
            </div>
        `;
    },
    
    // 秒表
    renderStopwatch(content) {
        content.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%;">
                <div id="stopwatch-display" style="font-size: 72px; font-weight: bold; margin-bottom: 30px;">00:00:00</div>
                <div style="display: flex; gap: 15px;">
                    <button id="start-btn" onclick="toggleStopwatch()" style="padding: 15px 40px; font-size: 18px; background: #667eea; color: white; border: none; border-radius: 5px;">开始</button>
                    <button onclick="resetStopwatch()" style="padding: 15px 40px; font-size: 18px; background: #f0f0f0; border: none; border-radius: 5px;">重置</button>
                </div>
            </div>
        `;
        
        let stopwatchInterval = null;
        let seconds = 0;
        let running = false;
        
        window.toggleStopwatch = function() {
            const btn = content.querySelector('#start-btn');
            const display = content.querySelector('#stopwatch-display');
            
            if (running) {
                clearInterval(stopwatchInterval);
                btn.textContent = '开始';
                btn.style.background = '#667eea';
            } else {
                stopwatchInterval = setInterval(() => {
                    seconds++;
                    const hrs = Math.floor(seconds / 3600);
                    const mins = Math.floor((seconds % 3600) / 60);
                    const secs = seconds % 60;
                    display.textContent = 
                        String(hrs).padStart(2, '0') + ':' +
                        String(mins).padStart(2, '0') + ':' +
                        String(secs).padStart(2, '0');
                }, 1000);
                btn.textContent = '暂停';
                btn.style.background = '#ffbd2e';
            }
            running = !running;
        };
        
        window.resetStopwatch = function() {
            clearInterval(stopwatchInterval);
            seconds = 0;
            running = false;
            content.querySelector('#stopwatch-display').textContent = '00:00:00';
            content.querySelector('#start-btn').textContent = '开始';
            content.querySelector('#start-btn').style.background = '#667eea';
        };
    },
    
    // 时钟应用
    renderClockApp(content) {
        content.innerHTML = `
            <div style="padding: 30px; text-align: center;">
                <h2>世界时钟</h2>
                <div id="world-clock" style="font-size: 64px; font-weight: bold; margin: 30px 0;">--:--:--</div>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-top: 30px;">
                    <div style="padding: 15px; background: #f0f0f0; border-radius: 10px;">
                        <div>北京</div>
                        <div class="city-time" data-offset="8">--:--</div>
                    </div>
                    <div style="padding: 15px; background: #f0f0f0; border-radius: 10px;">
                        <div>纽约</div>
                        <div class="city-time" data-offset="-5">--:--</div>
                    </div>
                    <div style="padding: 15px; background: #f0f0f0; border-radius: 10px;">
                        <div>伦敦</div>
                        <div class="city-time" data-offset="0">--:--</div>
                    </div>
                </div>
            </div>
        `;
        
        function updateWorldClock() {
            const now = new Date();
            content.querySelector('#world-clock').textContent = formatDateTime(now).time;
            
            content.querySelectorAll('.city-time').forEach(el => {
                const offset = parseInt(el.dataset.offset);
                const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
                const cityTime = new Date(utc + (3600000 * offset));
                el.textContent = formatDateTime(cityTime).time;
            });
        }
        
        updateWorldClock();
        setInterval(updateWorldClock, 1000);
    },
    
    // 词典
    renderDictionary(content) {
        content.innerHTML = `
            <div style="padding: 30px;">
                <h2>多语言词典</h2>
                <div style="display: flex; gap: 10px; margin-top: 20px;">
                    <input type="text" placeholder="输入要查询的单词..." style="flex: 1; padding: 15px; font-size: 16px; border: 1px solid #ddd; border-radius: 5px;">
                    <button style="padding: 15px 30px; background: #667eea; color: white; border: none; border-radius: 5px;">查询</button>
                </div>
                <div style="margin-top: 30px; padding: 20px; background: #f0f0f0; border-radius: 10px;">
                    <h3>示例查询结果</h3>
                    <p><strong>hello</strong> /həˈləʊ/</p>
                    <p style="color: #666;">int. 你好；喂</p>
                    <p style="color: #666;">n. 问候，招呼</p>
                </div>
            </div>
        `;
    },
    
    // Base64 转换器
    renderBase64Converter(content) {
        content.innerHTML = `
            <div style="padding: 20px;">
                <h2>Base64 编码/解码</h2>
                <div style="margin-top: 20px;">
                    <label>输入文本：</label>
                    <textarea id="base64-input" style="width: 100%; height: 150px; padding: 15px; margin-top: 10px; border: 1px solid #ddd; border-radius: 5px;" placeholder="输入要编码或解码的文本..."></textarea>
                </div>
                <div style="margin-top: 15px;">
                    <button onclick="encodeBase64()" style="padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px; margin-right: 10px;">编码</button>
                    <button onclick="decodeBase64()" style="padding: 10px 20px; background: #27c93f; color: white; border: none; border-radius: 5px;">解码</button>
                </div>
                <div style="margin-top: 20px;">
                    <label>结果：</label>
                    <textarea id="base64-output" readonly style="width: 100%; height: 150px; padding: 15px; margin-top: 10px; border: 1px solid #ddd; border-radius: 5px; background: #f0f0f0;"></textarea>
                </div>
            </div>
        `;
        
        window.encodeBase64 = function() {
            const input = content.querySelector('#base64-input').value;
            try {
                content.querySelector('#base64-output').value = btoa(input);
            } catch (e) {
                content.querySelector('#base64-output').value = '编码错误：请输入有效的文本';
            }
        };
        
        window.decodeBase64 = function() {
            const input = content.querySelector('#base64-input').value;
            try {
                content.querySelector('#base64-output').value = atob(input);
            } catch (e) {
                content.querySelector('#base64-output').value = '解码错误：请输入有效的 Base64 字符串';
            }
        };
    },
    
    // 正则表达式测试器
    renderRegexTester(content) {
        content.innerHTML = `
            <div style="padding: 20px;">
                <h2>正则表达式测试</h2>
                <div style="margin-top: 20px;">
                    <label>正则表达式：</label>
                    <input type="text" id="regex-pattern" value="\\d+" style="width: 100%; padding: 15px; margin-top: 10px; border: 1px solid #ddd; border-radius: 5px; font-family: monospace;">
                </div>
                <div style="margin-top: 15px;">
                    <label>测试文本：</label>
                    <textarea id="regex-text" style="width: 100%; height: 150px; padding: 15px; margin-top: 10px; border: 1px solid #ddd; border-radius: 5px;" placeholder="输入要测试的文本...">abc123def456</textarea>
                </div>
                <div style="margin-top: 15px;">
                    <button onclick="testRegex()" style="padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px;">测试匹配</button>
                </div>
                <div style="margin-top: 20px;">
                    <label>匹配结果：</label>
                    <div id="regex-result" style="padding: 15px; margin-top: 10px; background: #f0f0f0; border-radius: 5px; min-height: 50px;"></div>
                </div>
            </div>
        `;
        
        window.testRegex = function() {
            const pattern = content.querySelector('#regex-pattern').value;
            const text = content.querySelector('#regex-text').value;
            
            try {
                const regex = new RegExp(pattern, 'g');
                const matches = text.match(regex);
                
                if (matches) {
                    content.querySelector('#regex-result').innerHTML = 
                        '<strong>找到匹配项：</strong><br>' + 
                        matches.map(m => `<span style="background: #667eea; color: white; padding: 2px 6px; margin: 2px; border-radius: 3px;">${m}</span>`).join('');
                } else {
                    content.querySelector('#regex-result').textContent = '未找到匹配项';
                }
            } catch (e) {
                content.querySelector('#regex-result').textContent = '正则表达式错误：' + e.message;
            }
        };
    },
    
    // 二维码生成器
    renderQrGenerator(content) {
        content.innerHTML = `
            <div style="padding: 30px; text-align: center;">
                <h2>二维码生成器</h2>
                <div style="margin-top: 20px;">
                    <input type="text" placeholder="输入 URL 或文本..." style="width: 100%; padding: 15px; border: 1px solid #ddd; border-radius: 5px;">
                </div>
                <div style="margin-top: 20px;">
                    <button onclick="alert('二维码生成中...')" style="padding: 15px 40px; background: #667eea; color: white; border: none; border-radius: 5px; font-size: 16px;">生成二维码</button>
                </div>
                <div style="margin-top: 30px; padding: 30px; background: white; display: inline-block; border-radius: 10px;">
                    <div style="width: 200px; height: 200px; background: #f0f0f0; display: flex; align-items: center; justify-content: center; color: #999;">
                        二维码预览区域
                    </div>
                </div>
            </div>
        `;
    }
});

console.log('Main application initialized!');
