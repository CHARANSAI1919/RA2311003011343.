# Campus Notification System

This repository contains a full-stack campus notification system developed as part of the hiring evaluation.

## Project Structure

- `logging_middleware/`: Reusable TypeScript package for system-wide observable logging.
- `notification_app_be/`: Node.js Express backend implementing notification sorting and priority logic.
- `notification_app_fe/`: React (Material UI) dashboard for visualizing notifications.
- `notification_system_design.md`: Technical documentation of the architecture and logic.

## Key Features

- **Priority Sorting**: Notifications are sorted by type (Placement > Result > Event) and then by recency.
- **Observability**: Every system event is logged via a custom middleware and sent to a centralized server.
- **Clean UI**: Responsive dashboard built with Material UI, featuring color-coded priority indicators.
- **Proxy Logging**: Frontend logs are proxied through the backend to handle CORS restrictions.

## How to Run

### Backend
1. `cd notification_app_be`
2. `npm install`
3. `npm run dev`

### Frontend
1. `cd notification_app_fe`
2. `npm install`
3. `npm run dev` (Runs on http://localhost:3000)

## Roll Number
RA2311003011343
