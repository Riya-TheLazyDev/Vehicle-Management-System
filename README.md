# Vehicle Access Management System (VAMS)

A full-stack production-ready starter for managing vehicle entries and exits.

## Tech Stack
- **Frontend**: React (Vite) + TypeScript + Tailwind CSS + Shadcn UI
- **Backend**: Node.js + Express + MongoDB (Mongoose)
- **Auth**: JWT-based authentication
- **State**: Zustand
- **API**: Axios

## Project Structure
- `/client`: React frontend
- `/server`: Node backend

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### Installation

1. Install root dependencies:
   ```bash
   npm install
   ```

2. Install all sub-project dependencies:
   ```bash
   npm run install:all
   ```

3. Configure Environment Variables:
   - Client: Update `.env` in `/client`
   - Server: Update `.env` in `/server`

### Development

Run both client and server concurrently:
```bash
npm run dev
```

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:5000](http://localhost:5000)

## Features
- Modular MVC architecture on backend
- Clean TypeScript structure on frontend
- Pre-configured Shadcn UI and Tailwind
- JWT interceptors for API calls
- Basic Dashboard, Vehicles, and Logs routing
