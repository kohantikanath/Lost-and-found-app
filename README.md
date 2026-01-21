# Campus Lost & Found App

A full-stack mobile application for reporting and discovering lost found items on campus. Built with React Native (Expo) and Node.js (Express + MongoDB).

## Features
- **Report Found/Lost Items**: Upload images, set categories, location, and date.
- **Browse Feed**: View latest found items.
- **Search & Filter**: Filter by category (Found/Lost) or search by name.
- **My Items**: Manage items you have reported (Local storage persistence of IDs + CRUD).
- **Item Details**: View full details and contact info.

## Tech Stack
- **Frontend**: React Native, Expo, TypeScript, NativeWind (Tailwind CSS).
- **Backend**: Node.js, Express, TypeScript, MongoDB (Mongoose), Cloudinary (Image Upload).

## Prerequisites
- Node.js installed.
- MongoDB installed and running locally (or configured in `.env`).
- Android Emulator or iOS Simulator (or physical device with Expo Go).

## Setup Instructions

### Backend
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/campus-lost-found
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_key
   CLOUDINARY_API_SECRET=your_secret
   ```
4. Start the server:
   ```bash
   npm run dev
   # or
   npx ts-node src/server.ts
   ```

### Mobile App
1. Navigate to the mobile-app folder:
   ```bash
   cd mobile-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo app:
   ```bash
   npx expo start
   ```
4. Press `a` for Android, `i` for iOS, or scan the QR code with Expo Go.

## API Documentation
- `GET /api/items`: Fetch all items. Query params: `type`, `category`, `search`.
- `POST /api/items`: Create a new item. Body: `{ title, type, category, location, date, ... }`.
- `GET /api/items/:id`: Get item details.
- `PUT /api/items/:id`: Update item.
- `DELETE /api/items/:id`: Delete item.
- `POST /api/upload`: Upload image (multipart/form-data). Returns `{ url: string }`.

## Project Structure
- `backend/`: Server and Database logic.
- `mobile-app/`: React Native Frontend.
