# The Real-Time Grid Game 

Welcome to the **Grid Game** This is a simple but chaotic multiplayer experiment where everyone shares the same 20x20 canvas. 

The idea is simple: You claim blocks, others claim blocks, and everyone fights for territory in the real-time. Whether you're playing with a friend sitting next to you or someone across the world, you'll see their moves instantly on the screen.

## How to Play

It's super easy to Play:

1. **Join the Game**: Open the app and enter a username (any name works!).
2. **Claim Your Territory**: Click on any white block (or steal someone else's!) to paint it with your unique color.
3. **Watch the Cooldown**: You can't just spam clicks! After grabbing a block, you have to wait **1 second** before you can move again. Watch the indicator on the left—when it says **"Lessgo!"**, you're ready to click.
4. **Climb the Leaderboard**: The more blocks you keep, the higher your score. Check the leaderboard on the right to see who's dominating the grid.
5. **Don't Give Up**: Even if you leave, your blocks stay on the grid (marked as "Offline"). You can always come back and reclaim your glory!

## Features

- 20x20 interactive grid
- Real-time updates using WebSockets (Socket.io)
- Username support
- Leaderboard with online/offline status
- 1-second cooldown per user
- Server-side conflict handling
- Clean component-based React architecture

## Architecture

### Frontend- React (Vite)
- Component-based structure
- Custom socket hook
- CSS Modules styling

### Backend
- Node.js
- Express
- Socket.io
- In-memory grid state

### Real-Time Logic
- Server is the single source of truth
- All grid updates validated server-side
- Cooldown enforced on backend
- Broadcast model for instant synchronization
## How It Works

1. User connects and receives current grid state.
2. User claims a cell.
3. Server validates cooldown and updates grid.
4. Update is broadcast to all clients instantly.

## Deployment

Deployed on Render as a single service:
- Express serves React build
- WebSocket connection handled by same server
