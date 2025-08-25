# 井字棋遊戲開發記錄

## 專案概述
使用 Hono 框架建立後端 API，React 建立前端介面的井字棋小遊戲。

## 開發過程記錄

### 1. 初始設定與規劃

**使用者需求：**
- 使用 https://hono.dev/ 建立井字棋小遊戲
- 前端使用 React 框架
- 建立必要檔案並將規劃寫進 CLAUDE.md

**技術選擇：**
- 後端：Hono + Node.js + JavaScript（原本計劃用 TypeScript，後改為 JavaScript）
- 前端：React + Vite + JavaScript
- 通訊：REST API

**專案架構規劃：**
```
plan_with_cc/
├── backend/
│   ├── src/
│   │   ├── index.js          # Hono 服務器入口
│   │   ├── routes/
│   │   │   └── game.js       # 遊戲 API 路由
│   │   └── models/
│   │       └── game.js       # 遊戲邏輯模型
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Board.jsx     # 棋盤組件
│   │   │   ├── Square.jsx    # 格子組件
│   │   │   └── GameInfo.jsx  # 遊戲資訊組件
│   │   ├── hooks/
│   │   │   └── useGame.js    # 遊戲狀態管理
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── CLAUDE.md
```

### 2. 後端開發

**建立 Hono 專案：**
1. 建立後端目錄結構
2. 初始化 npm 專案
3. 安裝 Hono 相關套件：`hono`, `@hono/node-server`, `nodemon`

**遊戲邏輯實作 (models/game.js)：**
- `TicTacToeGame` 類別
- 3x3 棋盤狀態管理
- 移動驗證邏輯
- 勝利條件檢查（橫、直、斜線）
- 平局檢測
- 遊戲重置功能

**API 路由設計 (routes/game.js)：**
- `POST /api/game` - 建立新遊戲
- `GET /api/game/:id` - 取得遊戲狀態
- `PUT /api/game/:id/move` - 執行移動
- `DELETE /api/game/:id` - 重置遊戲

**服務器設置 (index.js)：**
- 整合 Hono 應用程式
- CORS 中間件配置
- 路由註冊

### 3. 前端開發

**React 專案建立：**
1. 使用 Vite 建立 React 專案
2. 建立組件和 hooks 目錄結構

**遊戲狀態管理 (hooks/useGame.js)：**
- API 通訊邏輯
- 遊戲狀態管理
- 錯誤處理
- 載入狀態

**UI 組件開發：**

**Square 組件：**
- 個別格子顯示
- 點擊事件處理
- 勝利格子高亮

**Board 組件：**
- 3x3 棋盤佈局
- 格子渲染
- 勝利組合檢測

**GameInfo 組件：**
- 遊戲狀態顯示
- 控制按鈕（重新開始、新遊戲）
- 錯誤訊息顯示

**App 組件：**
- 主要遊戲介面
- 組件整合

### 4. 問題解決過程

**問題 1：TypeScript 模組錯誤**
- 錯誤：`SyntaxError: Cannot use import statement outside a module`
- 解決：決定改用 JavaScript，移除 TypeScript 相關套件

**問題 2：ES6 模組支援**
- 錯誤：無法使用 import 語法
- 解決：在 package.json 加入 `"type": "module"`

**問題 3：端口衝突**
- 問題：3000 端口被佔用
- 解決：改用 3004 端口，同時更新前端 API 端點

**問題 4：CORS 政策阻擋**
- 錯誤：`Access to fetch blocked by CORS policy`
- 解決過程：
  1. 確認前端運行在 5174 端口（而非預期的 5173）
  2. 更新 CORS 設定支援多個端口
  3. 最終使用簡化的 `cors()` 設定

**問題 5：視覺顯示問題**
- 問題：棋盤和棋子都是白色，看不清楚
- 解決：更新 CSS 樣式
  - 格子：較大尺寸 (80x80px)、深色邊框、清晰對比
  - 棋盤：深色背景、圓角、陰影效果
  
**問題 6：狀態顯示欄可見性**
- 問題：白色背景配白色文字
- 解決：改用深色背景配亮色文字，增強對比度

### 5. 最終功能特色

**遊戲功能：**
- 完整井字棋邏輯實作
- 即時勝負判定
- 平局檢測
- 遊戲重置與新遊戲

**使用者體驗：**
- 響應式設計
- 視覺回饋（懸停效果、勝利動畫）
- 錯誤處理與狀態顯示
- 直觀的操作介面

**技術特點：**
- 前後端分離架構
- RESTful API 設計
- React Hooks 狀態管理
- 模組化組件設計

### 6. 專案啟動方式

**後端：**
```bash
cd backend
npm run dev
```
服務器運行於：http://localhost:3004

**前端：**
```bash
cd frontend
npm run dev
```
應用程式運行於：http://localhost:5174

### 7. 開發統計

**總成本：** $1.25  
**開發時間：** 42分32秒  
**程式碼異動：** 678行新增，74行刪除  
**使用模型：** Claude Sonnet, Claude 3.5 Haiku

### 8. 學習要點

1. **框架選擇：** Hono 提供輕量且高效能的 Web 框架解決方案
2. **模組系統：** 現代 JavaScript 專案中 ES6 模組的正確設置
3. **CORS 處理：** 前後端分離開發中的跨域資源共享配置
4. **視覺設計：** Web 應用中色彩對比度對使用者體驗的重要性
5. **錯誤處理：** 開發過程中逐步解決技術問題的方法論

這個專案展示了如何快速建立一個功能完整的 Web 應用程式，從初始規劃到最終部署的完整流程。