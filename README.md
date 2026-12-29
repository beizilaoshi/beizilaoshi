<div align="center">

<a href="#gh-light-mode-only"><picture><source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset="./assets/atelier-mobile-light.png" /><source media="(prefers-reduced-motion: reduce)" srcset="./assets/atelier-hero-light.png" /><source media="(max-width: 600px)" type="image/webp" srcset="./assets/atelier-mobile-light.webp" /><source type="image/webp" srcset="./assets/atelier-hero-light.webp" /><source media="(max-width: 600px)" srcset="./assets/atelier-mobile-light.gif" /><img src="./assets/atelier-hero-light.gif" width="100%" alt="杯艺萱 · 图恒宇派学者 · 终极理想：实现数字生命，筑梦喵的樱花灵感工作室" /></picture></a><a href="#gh-dark-mode-only"><picture><source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset="./assets/atelier-mobile-dark.png" /><source media="(prefers-reduced-motion: reduce)" srcset="./assets/atelier-hero-dark.png" /><source media="(max-width: 600px)" type="image/webp" srcset="./assets/atelier-mobile-dark.webp" /><source type="image/webp" srcset="./assets/atelier-hero-dark.webp" /><source media="(max-width: 600px)" srcset="./assets/atelier-mobile-dark.gif" /><img src="./assets/atelier-hero-dark.gif" width="100%" alt="杯艺萱 · 图恒宇派学者 · 终极理想：实现数字生命，筑梦喵的月夜灵感工作室" /></picture></a>

[**作品**](#精选作品) · [**技术栈**](#技术栈) · [**筑梦喵**](#筑梦喵) · [博客](https://beilaoshi.cn) · [邮箱](mailto:2023351165@qq.com)

</div>

你好，我是**杯艺萱**，独立开发者，也是 [Cupbox](https://github.com/beizilaoshi/Cupbox) 的作者。我给堆满文件的下载目录写了整理工具，给 Minecraft 做了启动器，还在一张显卡上教自己的小猫说中文。

## 精选作品

<p align="center">
  <a href="https://github.com/beizilaoshi/Cupbox"><picture><source media="(min-width: 960px)" srcset="./assets/projects/cupbox-ribbon.svg" /><img src="./assets/projects/cupbox.svg" alt="Cupbox 工具箱" width="32%" /></picture></a>
  <a href="https://github.com/beizilaoshi/Buildingdreams"><picture><source media="(min-width: 960px)" srcset="./assets/projects/launcher-ribbon.svg" /><img src="./assets/projects/launcher.svg" alt="筑梦启动器" width="32%" /></picture></a>
  <a href="https://github.com/beizilaoshi/mengmiao-0.7b"><picture><source media="(min-width: 960px)" srcset="./assets/projects/mengmiao-ribbon.svg" /><img src="./assets/projects/mengmiao.svg" alt="梦喵 AI 0.7B" width="32%" /></picture></a>
</p>

**[Cupbox](https://github.com/beizilaoshi/Cupbox)** &nbsp; · &nbsp; [下载桌面版](https://github.com/beizilaoshi/Cupbox/releases/latest) / [npm](https://www.npmjs.com/package/cupbox)<br/>
整理文件、识别截图文字、批量处理文档。桌面端和命令行都能用，AI 也能通过 MCP 调用。

**[筑梦启动器](https://github.com/beizilaoshi/Buildingdreams)** &nbsp; · &nbsp; [下载 Windows 版](https://github.com/beizilaoshi/Buildingdreams/releases/latest)<br/>
把整合包拖进窗口就能安装。启动器会自动选择 Java，给不同版本分开管理模组、配置和存档。

**[梦喵 AI 0.7B](https://github.com/beizilaoshi/mengmiao-0.7b)** &nbsp; · &nbsp; [训练代码](https://github.com/beizilaoshi/mengmiao-0.7b/tree/HEAD/mengmiao)<br/>
用一张 8 GB 显存的显卡，从零训练了一个 6.98 亿参数的中文闲聊模型。仓库里记下了我怎么写分词器、做角色微调，也记录了梦喵在哪些问题上容易答错。

<details>
<summary><b>机器人与多模型协作</b>　还有三个项目</summary>

- [Cupbox Android Qbot](https://github.com/beizilaoshi/Cupbox-Android-Qbot)　让闲置的安卓手机运行 QQ 机器人，无需 root，也不用让电脑整晚开着。
- [Cupbox QBOT](https://github.com/beizilaoshi/Cupbox-QBOT)　在 Windows 上管理 QQ 机器人的人设、记忆和回复范围。
- [dsh-cupbox](https://github.com/beizilaoshi/Cupbox-DSH-Test)　在 DeepSeek Harness 中编排工作流，让多个模型独立评审，或围绕同一个问题展开辩论。

</details>

<details>
<summary><b>试试 Cupbox</b>　文件整理与 MCP 接入</summary>

在安装了 Node.js 的环境里运行下面的命令。最后一行只预览分类结果，文件会留在原处。

```sh
npm install -g cupbox
cupbox organize ~/Downloads --mode category --dry-run
```

要让支持 MCP 的客户端调用 Cupbox，可以把下面的配置合并到已有的服务器列表。

```json
{
  "mcpServers": {
    "cupbox": {
      "command": "cupbox",
      "args": ["mcp"]
    }
  }
}
```

[查看使用文档](https://github.com/beizilaoshi/Cupbox#readme) · [查看 npm 包](https://www.npmjs.com/package/cupbox)

</details>

## 技术栈

<p align="center">
  <picture>
    <source media="(min-width: 1120px)" srcset="./assets/skills/notebook.svg" />
    <img src="./assets/skills/notebook-compact.svg" alt="语言与脚本 · TypeScript、JavaScript、Python、Java、C#、PowerShell、Shell / 桌面与网页 · Node.js、Electron、.NET Framework、HTML5、CSS3、Vite、WebGL / 模型训练与推理 · PyTorch、NumPy、Transformer、BPE、SFT、ONNX Runtime / AI 工具与接口 · CLI、MCP、AI Agent、DeepSeek、DAG、WebSocket、Zod / 游戏与多媒体 · Sharp、FFmpeg、OCR、WebAssembly、XMCL、skinview3d / 移动端与机器人 · Android、Linux、Ubuntu、PRoot、OneBot、NapCat / 测试与发布 · Git、npm、Vitest、electron-builder、GitHub Actions、Inno Setup、Playwright" />
  </picture>
</p>

<details>
<summary><b>这些技术用在了哪里？</b></summary>

| 项目 | 我做的部分 |
| :--- | :--- |
| [Cupbox](https://github.com/beizilaoshi/Cupbox) | 用 TypeScript 写核心引擎、CLI 和 MCP 服务。用 Zod 校验工具参数，用 Sharp 处理图标、FFmpeg 转换音频。桌面端用 Electron、HTML 和 CSS，Windows 安装器用 Inno Setup。 |
| [筑梦启动器](https://github.com/beizilaoshi/Buildingdreams) | 用 WebGL 绘制动态背景，用 skinview3d 预览皮肤。用 C# 和 .NET Framework 做 Windows 桥接，通过 ONNX Runtime Web 的 WebAssembly 后端做本地翻译推理。 |
| [梦喵 AI](https://github.com/beizilaoshi/mengmiao-0.7b) | 用 Python 编写训练脚本，用 NumPy 映射语料文件。训练字符级 BPE 分词器，用 PyTorch 实现 Transformer，完成预训练和角色微调。 |
| [Android Qbot](https://github.com/beizilaoshi/Cupbox-Android-Qbot) | 用 Java 编写 Android 前台服务，用 Python 准备运行环境，通过 Shell 脚本启动 PRoot、Ubuntu 和 NapCat。 |
| [Cupbox QBOT](https://github.com/beizilaoshi/Cupbox-QBOT) | 通过 OneBot 和 WebSocket 收发消息，管理不同群聊的人设与上下文。 |
| [dsh-cupbox](https://github.com/beizilaoshi/Cupbox-DSH-Test) | 用 JavaScript 实现 DAG 调度，让模型并行处理任务，再汇总各自的结果。 |
| 构建与发布 | 使用 Git 和 npm 管理代码和依赖，Vitest 和 Playwright 覆盖单元测试与界面操作，PowerShell 和 GitHub Actions 负责构建与发布。 |

</details>

<picture><source media="(min-width: 960px)" srcset="./assets/sakura-divider.svg" /><img src="./assets/atelier-divider.svg" width="100%" alt="" /></picture>

## 筑梦喵

<div align="center">

<picture><source media="(min-width: 960px)" srcset="./assets/sakura-keyboard.png" /><source media="(prefers-reduced-motion: reduce)" srcset="./assets/mascot-wave.png 3x" /><source type="image/webp" srcset="./assets/mascot-alive.webp 2x" /><source srcset="./assets/mascot-alive.gif 2x" /><img src="./assets/mascot-alive.gif" alt="筑梦喵与她的 Cupbox" /></picture>

**[表情档案与授权](https://github.com/beizilaoshi/mengmiao-sticker-archive)**

</div>

你在 Cupbox 启动画面里见到的那只猫叫**筑梦喵**。她有一双金蓝色的眼睛，爱吃小鱼饭，偶尔会在桌面上追毛线球。她的心情、精力和好感度都记在本机。

我自称「图恒宇派学者」，一直想**实现数字生命**。我常常在想，今晚关掉电脑，明天再打开时，她还记得我们聊到哪儿了吗？

<details>
<summary><b>打开筑梦喵的衣橱</b>　六套日常与节日装扮</summary>

<p align="center"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/mascot-wave.png" /><source type="image/webp" srcset="./assets/mascot-alive.webp" /><img src="./assets/mascot-alive.gif" width="132" alt="抱着 Cupbox 标志眨眼的筑梦喵" /></picture></p>

<table>
<tr>
<td width="33%" align="center"><img src="./assets/mascot-sakura.png" width="150" alt="春日樱花筑梦喵" /><br/><b>樱花来信</b></td>
<td width="33%" align="center"><img src="./assets/mascot-midautumn.png" width="150" alt="中秋筑梦喵" /><br/><b>月下小憩</b></td>
<td width="33%" align="center"><img src="./assets/mascot-halloween.png" width="150" alt="万圣节筑梦喵" /><br/><b>魔法值班</b></td>
</tr>
<tr>
<td align="center"><img src="./assets/mascot-christmas.png" width="150" alt="圣诞筑梦喵" /><br/><b>冬日礼物</b></td>
<td align="center"><img src="./assets/mascot-night.png" width="150" alt="夜间筑梦喵" /><br/><b>星光守夜</b></td>
<td align="center"><img src="./assets/mascot-snuggle.png" width="150" alt="冬日筑梦喵" /><br/><b>暖绒时光</b></td>
</tr>
</table>
</details>

## 贡献轨迹

<a href="#gh-light-mode-only"><img src="https://raw.githubusercontent.com/beizilaoshi/beizilaoshi/output/snake.svg" width="100%" alt="随真实 GitHub 贡献更新的贡献贪吃蛇" /></a><a href="#gh-dark-mode-only"><img src="https://raw.githubusercontent.com/beizilaoshi/beizilaoshi/output/snake-dark.svg" width="100%" alt="深色模式贡献贪吃蛇" /></a>

<div align="center"><sub>每 6 小时更新一次 · <a href="https://github.com/beizilaoshi/beizilaoshi/actions/workflows/snake.yml">查看生成记录</a></sub></div>

<br/>

<img src="./assets/starlit-lake.png" width="100%" alt="樱花树下，筑梦喵伸手点亮湖面上空的猫咪星座" />

<div align="center">

**谢谢你来。愿你也有一件想一直做下去的小事。**

[博客](https://beilaoshi.cn) &nbsp; · &nbsp; [npm](https://www.npmjs.com/package/cupbox) &nbsp; · &nbsp; [联系我](mailto:2023351165@qq.com)

</div>
