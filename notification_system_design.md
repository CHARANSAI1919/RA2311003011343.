# Campus Notification System - Design & Architecture

## 1. Project Overview

This project is a full-stack solution for managing campus notifications. My goal was to create a clean, responsive dashboard that handles high-priority alerts (like placements and results) efficiently. It's built with a React frontend and an Express-based Node.js backend. 

One of the key requirements was keeping everything "observable," so I've integrated a custom logging middleware that tracks events across the entire system.

The project is organized under the roll number directory `RA2311003011343`.

---

## 2. How Notifications Flow Through the System

1.  **Booting Up**: When the backend starts, it uses my pre-configured credentials to talk to the evaluation service.
2.  **Requesting Data**: When you open the dashboard, the frontend asks the backend for notifications.
3.  **Processing (The "Brain")**: The backend doesn't just pass data through. It:
    *   **Fetches**: Pulls the latest raw data from the external provider.
    *   **Filters**: Only shows what the user wants to see (e.g., just Placements).
    *   **Prioritizes**: This is the important part. I've ranked them so Placements show up first, followed by Results, then general Events.
    *   **Sorts by Time**: If two things have the same priority, the newest one wins.
4.  **UI Rendering**: The React frontend takes this processed list and displays it using Material UI cards. I've added color-coded borders to make the priorities visually obvious.

---

## 3. Priority Logic Explanation

The priority logic is implemented in the `NotificationService` on the backend:

```typescript
const TYPE_PRIORITY: Record<string, number> = {
    'Placement': 1, // High
    'Result': 2,    // Medium
    'Event': 3      // Low
};

// Sorting algorithm
filtered.sort((a, b) => {
    const pA = TYPE_PRIORITY[a.type] || 99;
    const pB = TYPE_PRIORITY[b.type] || 99;

    if (pA !== pB) {
        return pA - pB; // Lower number = Higher priority
    }

    // Secondary sort: Latest timestamp first
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
});
```

---

## 4. Logging Middleware Flow

The `Log(stack, level, package, message)` function is used in both the frontend and backend.

- **Stack**: Identifies if the log originated from `backend` or `frontend`.
- **Level**: Categorizes the severity (`debug`, `info`, `warn`, `error`, `fatal`).
- **Package**: Identifies the specific layer (e.g., `service`, `controller`, `hook`, `api`).
- **Destination**: Every log is printed to the local console AND sent via `POST` to the Evaluation Log Server.

### Example Log Payload
```json
{
  "stack": "backend",
  "level": "info",
  "package": "service",
  "message": "Successfully fetched 50 notifications",
  "timestamp": "2026-05-02T11:20:00.000Z"
}
```

---

## 5. Technology Stack

- **Frontend**: React (TypeScript), Material UI, Axios, Vite.
- **Backend**: Node.js, Express, TypeScript, Axios, Cors.
- **Middleware**: Custom Logging package.
- **API Integration**: RESTful communication with the Evaluation Service.
