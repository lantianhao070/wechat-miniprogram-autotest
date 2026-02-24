const automator = require('miniprogram-automator');
const { spawn } = require('child_process');
const path = require('path');
const os = require('os');

// ─── 配置区 ─────────────────────────────────────────────────────────────────
// 优先从命令行参数读取，其次使用环境变量，最后使用默认值

function getConfig() {
    const args = process.argv.slice(2);
    const get = (flag, envKey, defaultVal) => {
        const idx = args.indexOf(flag);
        if (idx !== -1 && args[idx + 1]) return args[idx + 1];
        if (process.env[envKey]) return process.env[envKey];
        return defaultVal;
    };

    // 自动探测微信开发者工具默认安装路径
    const defaultCliDir =
        os.platform() === 'win32'
            ? 'C:\\Program Files (x86)\\微信web开发者工具'
            : '/Applications/wechatwebdevtools.app/Contents/MacOS';

    return {
        devtoolsDir: get('--devtools', 'DEVTOOLS_DIR', defaultCliDir),
        projectPath: get('--project', 'PROJECT_PATH', process.cwd()),
        autoPort: parseInt(get('--port', 'AUTO_PORT', '9420')),
    };
}

// ─── 启动微信开发者工具 ─────────────────────────────────────────────────────
function launchDevTools(config) {
    return new Promise((resolve, reject) => {
        const isWin = os.platform() === 'win32';
        const cliBat = path.join(config.devtoolsDir, isWin ? 'cli.bat' : 'cli');

        console.log(`\n[launch] 工具目录 : ${config.devtoolsDir}`);
        console.log(`[launch] 项目路径 : ${config.projectPath}`);
        console.log(`[launch] 自动化端口: ${config.autoPort}\n`);

        let proc;
        if (isWin) {
            // Windows: spawn 无法直接执行 .bat，需借助 cmd /c
            proc = spawn('cmd', ['/c', cliBat, 'auto', '--project', config.projectPath, '--auto-port', String(config.autoPort)], {
                stdio: ['ignore', 'pipe', 'pipe'],
            });
        } else {
            // macOS / Linux
            proc = spawn(cliBat, ['auto', '--project', config.projectPath, '--auto-port', String(config.autoPort)], {
                stdio: ['ignore', 'pipe', 'pipe'],
            });
        }

        proc.stdout.on('data', (d) => console.log('[devtools]', d.toString().trim()));
        proc.stderr.on('data', (d) => console.log('[devtools]', d.toString().trim()));
        proc.on('error', (err) => reject(new Error(`启动失败: ${err.message}\n请确认 --devtools 路径正确`)));

        // 等待工具启动（8 秒）
        setTimeout(resolve, 8000);
    });
}

// ─── 主流程 ─────────────────────────────────────────────────────────────────
async function main() {
    const config = getConfig();

    console.log('=== 微信小程序自动化测试 · 连接测试 ===');

    try {
        await launchDevTools(config);

        console.log(`正在连接 ws://127.0.0.1:${config.autoPort} ...`);
        const miniProgram = await automator.connect({
            wsEndpoint: `ws://127.0.0.1:${config.autoPort}`,
        });

        console.log('\n✅ 连接成功！');
        const page = await miniProgram.currentPage();
        console.log('📄 当前页面路径:', page.path);

        // ── 在这里添加你的测试逻辑 ──────────────────────────────────────────
        // 例如：
        // const el = await page.$('.btn-login');
        // await el.tap();
        // const text = await el.text();
        // console.assert(text === '登录', '按钮文字不匹配');
        // ─────────────────────────────────────────────────────────────────────

        await miniProgram.disconnect();
        console.log('\n✅ 连接已断开，测试完成！');

    } catch (error) {
        console.error('\n❌ 失败:', error.message);
        console.log('\n排查清单：');
        console.log('  1. 微信开发者工具 → 设置 → 安全 → 服务端口        [开启]');
        console.log('  2. 微信开发者工具 → 设置 → 安全 → 允许获取工具登录票据 [开启]');
        console.log(`  3. 开发者工具安装路径是否正确？当前: ${getConfig().devtoolsDir}`);
        console.log('     如不正确，请用 --devtools 参数指定，例如:');
        console.log('     node test-connection.js --devtools "C:\\Program Files (x86)\\微信web开发者工具" --project "C:\\your-project"');
        process.exit(1);
    }
}

main();
