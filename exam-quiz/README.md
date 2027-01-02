# 期末刷题 PWA

面向手机复习的多科目刷题站，内置四个刷题科目：

- Java程序设计任务驱动教程：124 题，按课堂测试涉及的 5 个单元分组
- Java期末重点：41 个考点/答题模板，按 5 个专题分组
- 数据采集与预处理：171 题，按原教材 5 个章节分组
- 形势与政策：30 题，按 2 个专题分组

## 功能

- 顺序刷题、随机刷题、只刷错题、只刷未做、背题模式
- 急救速览：题目、正确答案与解析连续展示，适合考前快速复习
- 按知识模块刷题 / 背题 / 重置
- 单选、多选、判断自动判分
- 填空、简答、代码填空采用“查看答案 + 自评”卡片
- 错题本、收藏夹、跨题搜索
- 多科独立进度，支持进度导出与导入
- 深色 / 浅色主题，PWA 离线缓存

## 文件

- `index.html`：页面结构
- `app.css`：样式与响应式布局
- `app.js`：答题逻辑、状态与交互
- `data-java.js`、`data-java-exam.js`、`data-dc.js`、`data-sz.js`：四个科目题库
- `sw.js`、`manifest.webmanifest`、`icons/`：PWA 离线与安装配置

## 本地预览

```powershell
cd E:\Codex\studyspace\exam-quiz
python -m http.server 8765 --bind 127.0.0.1
```

浏览器打开 `http://127.0.0.1:8765/`。

## 部署

把整个目录上传到 GitHub 仓库，并在仓库 Settings → Pages 中选择对应分支与目录即可。
PWA 安装与 Service Worker 需要 HTTPS（`localhost` 除外）。
