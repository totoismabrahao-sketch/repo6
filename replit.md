# Painel de Metas do Mateus

## Overview
A personal goals tracking application with a gamification system. Users can create goals, earn points upon completion, and level up their progress. The app features a clean, modern interface with progress tracking, a 24-hour deadline system, and a daily item shop with RPG-style collectibles.

## Project Type
- **Framework**: React 19 + Vite
- **Backend**: Express.js (for production static serving)
- **Language**: JavaScript (ES Modules)
- **UI Language**: Portuguese (Brazilian)
- **Icons**: Lucide React

## Architecture

### Structure
```
.
├── client/              # React application source
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── hooks/       # Custom hooks
│   │   ├── utils/       # Utility functions
│   │   ├── styles/      # CSS styles
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # React entry point
│   └── index.html       # HTML template
├── dist/public/         # Built application (production)
├── server.js            # Express server for production
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies
```

### Technology Stack
- **Frontend**: React 19 with Vite
- **State Management**: React Hooks (useState, useEffect)
- **Styling**: CSS with CSS Variables
- **Storage**: localStorage for persistence
- **Server**: Node.js 20 + Express.js
- **Dev Server**: Vite (port 5000)
- **Icons**: Lucide React

## Setup & Running

### Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Production Server
```bash
npm start
```

## Features

### Core Features
- 🎯 **Daily & Weekly Goals**: Create daily goals (10 pts) or weekly goals (50 pts) with separate tabs
- ⏱️ **Countdown Timers**: Visual timers showing time remaining (daily goals until midnight, weekly goals until Sunday 23:59:59)
- ⏰ **Auto-Reset System**: Daily goals reset every day, weekly goals reset every Sunday (automatic weekly rollover)
- 🔥 **Streak System**: Track consecutive days with completed goals, visual flame animation with 11 evolving color tiers (5-45 days)
- 🏆 **Level System**: Gain XP and level up (100 XP per level) with 11 dynamic color tiers changing at levels 5, 7, 10, 15, 20, 25, 30, 35, 40, 45
- 💯 **Points System**: Earn and spend points in the shop
- 📊 **Statistics Dashboard**: Track completed goals, active goals, achievements unlocked, and max streak
- 🏅 **Achievements/Marcos**: Bronze, silver, and gold achievements for milestones
  - Goal completion achievements (1, 3, 5, 10, 15, 25, 50, 100 goals)
  - Level achievements (3, 5, 10, 15, 20, 30)
  - Collection achievements (1, 5, 10, 15, 25, 30, 50 items)
  - Item usage achievements (1, 5, 10, 25, 50 items used)
- 🗑️ **Completed Goals Management**: View and clear history of completed goals

### Shop & Inventory
- 🎨 **Theme Switcher**: Toggle between light, dark, and system themes
- 🛒 **Daily Item Shop**: Purchase random RPG-style items that refresh daily (guaranteed 3+ distinct rarities)
- 📦 **Inventory Modal**: View collected items with icons, rarity, and purchase dates
- ⭐ **Rarity System**: Items come in 5 rarities (Comum, Incomum, Raro, Épico, Lendário)
- 🎨 **Item Icons**: Each item has a unique Lucide React icon (Wand2, Sword, Shield, Crown, etc.)
- ✨ **Legendary Glow**: Legendary items have animated glow effect in shop and inventory
- 🔔 **Notifications**: Visual feedback when completing goals, leveling up, unlocking achievements, or reaching new streak records

### Item Usage System (NEW - 2025-10-13)
- 🎯 **Drag-and-Drop**: Drag items from inventory to daily goals to boost rewards
- 💪 **Rarity Multipliers**: Items boost goal rewards based on rarity (1.2x to 3x)
  - Comum: +20% points (1.2x multiplier) + 1h time bonus
  - Incomum: +50% points (1.5x multiplier) + 2h time bonus
  - Raro: +100% points (2x multiplier) + 3h time bonus
  - Épico: +150% points (2.5x multiplier) + 4h time bonus
  - Lendário: +200% points (3x multiplier) + 6h time bonus
- ⏰ **Time Bonus**: Items add extra time to goals, displayed with animated green badge
- 🎨 **Visual Feedback**: Goals show boosted state with green highlighting, time bonus badge, original/boosted points, and item badge with sparkle animation
- 📊 **Item Usage Tracking**: Track total items used with new achievements
- ⚡ **Auto-Close Inventory**: Inventory automatically closes after successfully using an item on a goal
- 🖱️ **Smart Overlay**: Inventory overlay becomes transparent during drag, allowing drop events to reach goal cards

### UI/UX Improvements
- Smooth animations and transitions
- Responsive design for all screen sizes
- Modern gradient effects
- Toast notifications for user feedback
- Clean, minimal interface
- Hot module replacement in development

## Recent Changes
- **2025-10-15 (GitHub Import Setup - Replit)**: Successfully imported and configured for Replit
  - Upgraded Node.js from 18.20.8 to 20.19.3 (required for Vite 7.1.9+)
  - Installed all npm dependencies (141 packages)
  - Created .gitignore for Node.js/Vite projects
  - Configured development workflow (npm run dev) on port 5000
  - Verified Vite dev server with HMR and proxy support working correctly
  - Configured deployment (autoscale) with build and run commands
  - All features tested and working: goals system, shop, inventory, achievements, cards, affinity slot
  - Application fully functional with theme toggle, statistics tracking, and all UI features
  
- **2025-10-13 (Bug Fixes - Latest)**: Critical Item Boost System Fixes
  - **Inventory Visibility During Drag**:
    - Fixed inventory overlay to become highly transparent (0.3 opacity) during drag
    - Removed blur effect during drag for better visibility of daily goals
    - Maintained interactive modal while making overlay see-through
  - **Boosted Points Application**:
    - Fixed critical bug where boosted points weren't being awarded on goal completion
    - Changed completeGoal function to use `goal.boostedPoints || goal.points` instead of always using base points
    - Notifications now correctly show actual points earned (boosted value)
  - **Time Extension Logic**:
    - Fixed timer to properly extend deadline by timeBonus hours
    - Daily goals with items now expire at (midnight + timeBonus hours) instead of always at midnight
    - Timer correctly displays days when timeBonus extends past midnight (e.g., 1d 2h 30m)
    - Added dependency on goal.timeBonus to useEffect for proper timer updates

- **2025-10-13 (Final Update)**: Time Bonus System & Drag-and-Drop Fixes
  - **Time Bonus System**:
    - Items now boost BOTH time and points on daily goals
    - Added time bonus calculations based on rarity (1-6 hours)
    - Visual time bonus badge with animated green pulse glow appears in timer section
    - Item badge shows item name and time bonus with sparkle animation
    - Updated notifications to show both time and point boosts
  - **Drag-and-Drop Fixes**:
    - Fixed critical bug where inventory overlay blocked drop events
    - Implemented smart overlay with pointer-events: none during drag
    - Inventory modal remains interactive while overlay is transparent
    - Drop events now properly reach goal cards during drag
    - Inventory closes automatically after successful item use (not during drag)

- **2025-10-13 (Later Update)**: Item Usage System & UX Improvements
  - **Item Usage System**:
    - Implemented drag-and-drop from inventory to daily goals
    - Added rarity-based reward multipliers (1.2x - 3x)
    - Items are consumed when used on goals
    - Visual feedback for drag-over and boosted goals
    - Item usage tracking with itemsUsed counter
  - **New Achievements**:
    - Added 5 new item usage achievements (Tático, Estrategista de Itens, Usuário Experiente, Mestre dos Itens, Lenda dos Itens)
  - **UX Improvements**:
    - Legendary items now have animated glow effect in shop and inventory
    - Added completed goals section with clear history button
    - Enhanced visual feedback for boosted goals showing original and boosted points
  
- **2025-10-13 (Initial)**: Complete Rebuild & Enhanced Features
  - **Initial Rebuild**: Rebuilt entire application from scratch with React + Vite
  - **Daily & Weekly Goals System**:
    - Refactored from 24-hour deadlines to Daily (10 pts) and Weekly (50 pts) tabs
    - Implemented automatic reset: daily goals reset every day, weekly goals reset every Sunday
    - Fixed critical bug: weekly reset now uses ISO week calculation to work regardless of when user opens app
    - Added countdown timers showing time remaining (daily until midnight, weekly until Sunday 23:59:59)
  - **Streak System** (Added 2025-10-13):
    - Implemented daily streak tracking for consecutive days with completed goals
    - Visual streak card with animated flame icon that changes colors based on streak length
    - 11 color tiers evolving from yellow (Iniciante) to black (Eterno) at levels: 1, 5, 7, 10, 15, 20, 25, 30, 35, 40, 45 days
    - Streak names: Iniciante, Aquecendo, Intenso, Flamejante, Ardente, Celestial, Mítico, Épico, Lendário, Divino, Eterno
    - Max streak tracking displayed in progress modal with flame animation
    - Automatic streak reset if user misses a day
  - **Level System Enhancements** (2025-10-13):
    - Updated level color progression to change more frequently
    - 11 color tiers from blue to black at levels: 1, 5, 7, 10, 15, 20, 25, 30, 35, 40, 45
    - Colors evolve through blue → yellow → pink/red → red → orange → sky blue → deep blue → light purple → legendary purple → dark purple → eternal black
  - **Shop & Inventory Enhancements**:
    - Added Lucide React icons to all shop items (Wand2, Sword, Shield, Crown, etc.)
    - Created inventory modal with visual item display showing icons, rarity, and purchase dates
    - Fixed icon compatibility (replaced non-existent 'Boot' with 'Footprints')
    - Guaranteed minimum of 3 distinct rarities in daily shop (Comum, Raro, Épico)
  - **Achievements/Marcos System**:
    - Implemented bronze, silver, and gold achievement tiers
    - Auto-unlock achievements when milestones are reached (complete goals, level up, collect items)
    - Added "Marcos Desbloqueados" to statistics dashboard
  - **Replit Environment Setup**:
    - Upgraded to Node.js 20.19.3 (required for Vite 7.1.9)
    - Removed restrictive allowedHosts to allow all hosts (Replit proxy requirement)
    - Fixed HMR WebSocket connection for Replit domains
    - Configured deployment (autoscale) with build and run commands
    - Created .gitignore for Node.js/Vite projects
    - Installed all npm dependencies

## Configuration

### Environment
- **Node.js**: 20.19.3 (required for Vite 7.1.9+)
- **Package Manager**: npm

### Server Configuration
- **Host**: 0.0.0.0 (allows Replit proxy access)
- **Port**: 5000 (configurable via PORT env var)
- **Static Files**: Served from `dist/public/` in production
- **Allowed Hosts**: .replit.dev, .repl.co (for Replit proxy)
- **HMR**: WebSocket via wss:// on port 443 using REPLIT_DEV_DOMAIN

### Deployment
- **Type**: Autoscale (stateless web app)
- **Build**: `npm run build` (compiles React app to dist/public)
- **Run**: `node server.js` (serves built static files)

## Notes
- This project was rebuilt from scratch with full React source code
- The app uses localStorage for data persistence (client-side only)
- All UI text is in Portuguese (Brazilian)
- Development uses Vite dev server with hot module replacement
- Production uses Express to serve the built static files
