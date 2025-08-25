# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Simple tic-tac-toe game using Hono for backend and React for frontend.

## Project Structure

```
plan_with_cc/
├── backend/
│   ├── src/
│   │   ├── index.js          # Hono server entry point
│   │   ├── routes/
│   │   │   └── game.js       # Game API routes
│   │   └── models/
│   │       └── game.js       # Game logic model
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Board.jsx     # Board component
│   │   │   ├── Square.jsx    # Square component
│   │   │   └── GameInfo.jsx  # Game info component
│   │   ├── hooks/
│   │   │   └── useGame.js    # Game state management
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── CLAUDE.md
```

## Technology Stack

- **Backend**: Hono + Node.js + JavaScript
- **Frontend**: React + Vite + JavaScript
- **Communication**: REST API

## Development Commands

### Backend
- `npm run dev` - Start development server
- `npm start` - Start production server

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Endpoints

- `GET /api/game/:id` - Get game state
- `POST /api/game` - Create new game
- `PUT /api/game/:id/move` - Make a move
- `DELETE /api/game/:id` - Reset game

## Game Logic

The tic-tac-toe game includes:
- 3x3 grid board
- Two players (X and O)
- Win condition checking (rows, columns, diagonals)
- Draw condition detection
- Game state persistence in memory