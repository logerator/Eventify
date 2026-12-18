# Eventify

Eventify is an event discovery app. Search and filter upcoming events, save the ones you like, and find them again under My Events. Admins can add, edit and delete events.

Built with React, an Express API with JWT logins, and MariaDB.

## Run it locally

You need [Node.js](https://nodejs.org/) 18 or newer and [MariaDB](https://mariadb.org/download/).

1. Create the database:

   ```sql
   CREATE DATABASE eventify;
   ```

2. Copy `backend/.env.example` to `backend/.env` and fill in your MariaDB password.

3. Start the backend (port 8080). On first start it creates the tables, 100 demo events and the demo accounts below.

   ```sh
   cd backend
   npm install
   npm start
   ```

4. In a second terminal, start the frontend at http://localhost:3000:

   ```sh
   npm install
   npm start
   ```

The frontend talks to `http://localhost:8080` by default. To point it at another backend, set `REACT_APP_API_URL` when you start or build it.

## Demo accounts

| Role  | Email                | Password    |
|-------|----------------------|-------------|
| User  | `demo@eventify.app`  | `Demo1234!`  |
| Admin | `admin@eventify.app` | `Admin1234!` |

## Team

Built by [logerator](https://github.com/logerator), [Vincent451](https://github.com/Vincent451), [Omarelsa1125](https://github.com/Omarelsa1125) and [tylerjoao](https://github.com/tylerjoao).
