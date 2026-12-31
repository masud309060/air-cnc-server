# AirCnc Server

Backend REST API for the **AirCnc** hotel & apartment booking application, built with **Node.js**, **Express 5**, **MongoDB Atlas**, and **Mongoose 9**.

**Live API**: `https://air-cnc-server.onrender.com`

## Tech Stack
- **Node.js** & **Express 5**
- **MongoDB Atlas** & **Mongoose 9**
- **CORS** (configurable via `CLIENT_URL`)
- **Morgan**, **Cookie Parser**, **Dotenv**, & **Shortid**

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/experiences` | Fetch all experiences |
| `POST` | `/api/experiences` | Create a new experience |
| `DELETE` | `/api/experiences/:id` | Delete an experience by ID |
| `GET` | `/api/homes` | Fetch all featured homes |
| `POST` | `/api/homes` | Create a new home listing |
| `GET` | `/api/hotels` | Fetch all hotels / stays |
| `POST` | `/api/hotels` | Create a new hotel listing |
| `GET` | `/api/booking?email=<email>` | Fetch bookings for a user email (newest first) |
| `POST` | `/api/booking` | Create a new booking (`address`, `hotel`, `totalPrice` required) |
| `DELETE` | `/api/booking/:id` | Cancel / delete a booking by ID |

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root (see `.env.example`):
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
   PORT=5000
   CLIENT_URL=http://localhost:3000
   ```
   *(URL-encode special characters like `@` → `%40` in the database password.)*
3. Start the server:
   ```bash
   npm start
   ```
   The server listens on `http://localhost:5000` (or `process.env.PORT`).

## Deployment (Render)
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment Variables**: `MONGODB_URI`, `CLIENT_URL` (comma-separated allowed origins, e.g. your Netlify URL and `http://localhost:3000`)
- **MongoDB Atlas**: Ensure `0.0.0.0/0` is allowed under **Network Access**.

