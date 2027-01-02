
# Animated Character Studio

Animated Character Studio is a full-stack MERN web application for organising animated video projects. Users can create projects, manage scenes and characters, and save their favourite projects.
<img width="1887" height="871" alt="image" src="https://github.com/user-attachments/assets/88bcc83f-56f5-4b4a-af11-0553e384a05e" />

## Features

- user registration, login and logout
- create, view, edit and delete animation projects
- add and manage scenes within projects
- add characters to projects
- project and scene status tracking
- search or filter projects by status
- save and remove favourite projects
- separate Favourites page
- light and dark themes
- protected pages and user-specific project data

## Technologies Used

**Frontend**
- React and Vite
- Material UI
- React Router
- TanStack React Query
- React Context

**Backend**
- Node.js and Express
- MongoDB and Mongoose
- JWT authentication
- bcrypt for password hashing

## Project Structure

- `client/` — React frontend
- `server/` — Express API, routes and database models
- `AGENTS.md` — AI pair-programming instructions
- `AI_GUIDELINES.md` — AI usage guidelines
- `PROMPT.md` — provided AI assistant instructions

## How It Works

Users can register or log in to access their own projects. Each project contains details such as its title, description and status, along with scenes and characters.

<img width="515" height="322" alt="image" src="https://github.com/user-attachments/assets/17c4a094-71fe-4cd4-827d-380ab0c7f2a6" />

Users can also add projects to their Favourites list. The list is stored in MongoDB and can be accessed from a separate page.

<img width="888" height="582" alt="image" src="https://github.com/user-attachments/assets/5d98f151-448b-410f-a3cd-e1015d93c546" />

The frontend communicates with the Express API, and JWT authentication is used to protect user data.

## How to Run the Project

1. Install Node.js and make sure MongoDB is running.
2. Open the `server` folder and run:
   ```bash
   npm install
   npm run dev
   ```
3. Add a `.env` file in the `server` folder with `MONGO_URI` and `JWT_SECRET`.
4. Open the `client` folder in another terminal and run:
   ```bash
   npm install
   npm run dev
   ```
5. Open `http://localhost:5173` in your browser.

## Testing

I tested the application in the browser and used Postman to check the API endpoints. I also tested the light and dark themes, project management and Favourites functionality.

## Coursework

This application was developed for the Web App Development 2 assignment at SETU.

