# 🤖 微信小程序自动化测试模板

> 解决 Windows 下 `miniprogram-automator` 连接微信开发者工具的全套踩坑方案

**作者：量子泡菜** | [GitHub](https://github.com/lantianhao070)

## 特性

- ✅ **自动探测**默认安装路径，大多数情况零配置
- ✅ 支持 **命令行参数** / **环境变量** 自定义路径
- ✅ 解决 Windows 下 `spawn` 无法直接执行 `.bat` 的问题
- ✅ 固定 `--auto-port` 端口，不再受工具服务端口随机变化影响
- ✅ 同时支持 **Windows** 和 **macOS**

---

## 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/你的用户名/wechat-miniprogram-autotest.git
cd wechat-miniprogram-autotest
```

### 2. 安装依赖

```bash
npm install
```

### 3. 微信开发者工具设置（必做！）

打开微信开发者工具 → **设置 → 安全** → 确认以下两项**均已开启**：

| 选项 | 状态 |
|------|------|
| 服务端口 | ✅ 开启 |
| 允许获取工具登录票据 | ✅ 开启 |

### 4. 运行测试

**① 如果你使用默认安装路径（自动探测）：**
```bash
# 在你的小程序项目根目录下运行
node test-connection.js
```

**② 如果安装路径不是默认路径：**
```bash
node test-connection.js \
  --devtools "C:\Program Files (x86)\微信web开发者工具" \
  --project "C:\your-miniprogram-project"
```

**③ 也可以用环境变量：**
```bash
# Windows CMD
set DEVTOOLS_DIR=C:\Program Files (x86)\微信web开发者工具
set PROJECT_PATH=C:\your-project
node test-connection.js

# macOS / Linux
export DEVTOOLS_DIR=/Applications/wechatwebdevtools.app/Contents/MacOS
export PROJECT_PATH=/Users/you/your-project
node test-connection.js
```

---

## 默认安装路径参考

| 系统 | 默认路径 |
|------|---------|
| Windows | `C:\Program Files (x86)\微信web开发者工具` |
| macOS | `/Applications/wechatwebdevtools.app/Contents/MacOS` |

---

## 成功输出示例

```
=== 微信小程序自动化测试 · 连接测试 ===

[launch] 工具目录 : C:\Program Files (x86)\微信web开发者工具
[launch] 项目路径 : C:\your-project
[launch] 自动化端口: 9420

[devtools] √ Using AppID: wxXXXXXXXXXXXX
[devtools] √ auto

正在连接 ws://127.0.0.1:9420 ...

✅ 连接成功！
📄 当前页面路径: pages/index/index

✅ 连接已断开，测试完成！
```

---

## 常见问题

**Q：报错 `Failed connecting to ws://...`，怎么办？**  
A：检查「允许获取工具登录票据」是否已开启。

**Q：报错 `启动失败`，怎么办？**  
A：用 `--devtools` 参数手动指定你的开发者工具安装路径。

**Q：端口 9420 被占用怎么办？**  
A：用 `--port 9421`（或其他未被占用的端口）。

---

## 在此基础上添加测试

打开 `test-connection.js`，在注释区域内添加你的测试逻辑：

```js
// ── 在这里添加你的测试逻辑 ──
const el = await page.$('.your-button');
await el.tap();
const text = await el.text();
console.assert(text === '期望的文字', '断言失败');
```

---

## 参考文档

- [miniprogram-automator 官方文档](https://developers.weixin.qq.com/miniprogram/dev/devtools/auto/automator.html)
- [微信开发者工具 CLI](https://developers.weixin.qq.com/miniprogram/dev/devtools/cli.html)

---

## ☕ 请我喝杯咖啡

如果这个项目帮到了你，欢迎请我喝杯咖啡 😄  
你的支持是我持续分享的动力！

> 可以通过微信/支付宝扫码，或在 GitHub 上给项目点个 ⭐ Star，都是对我很大的鼓励！
<img width="497" height="701" alt="image" src="https://github.com/user-attachments/assets/a1e1f198-cc84-460d-8337-f6011e744a00" />
<img width="455" height="557" alt="image" src="https://github.com/user-attachments/assets/6049bae4-b193-476c-bd31-6591d110c589" />


---

## License

MIT

---

*Made with ❤️ by [量子泡菜](https://github.com/lantianhao070)*
