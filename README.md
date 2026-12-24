# HomeCare - Smart Household Maintenance Tracker

## About the Project
HomeCare is a MERN web app to keep track of home appliances and their servicing.

## Problem Statement
At home we often forget when an appliance was last serviced. HomeCare keeps the dates in one place and shows what is due.

## Features
- Sign up, login, logout and a demo account
- Add, edit, delete, search and filter appliances
- Add, edit and delete service records
- Next service date calculated automatically
- Status: Overdue, Due Soon (within 30 days), Up to Date
- Dashboard and reminders

## Technologies Used
MongoDB Atlas, Mongoose, Express.js, React, Node.js, Vite, CSS, bcryptjs, JSON Web Token

## Architecture
React page → api.js → Express route → controller → Mongoose model → MongoDB

Collections: users, appliances, services

## How Sign Up and Login Work
- At sign up, the password is hashed with bcrypt before saving.
- At login, bcrypt compares the password with the saved hash.
- The server sends a token (JWT) valid for 7 days.
- The browser sends the token with each request, so users see only their own data.

## Setup
1. Install Node.js and clone this repository.
2. Create `backend/.env`:

       PORT=5000
       MONGO_URI=your_mongodb_link
       JWT_SECRET=any_long_random_text

## How to Run
Terminal 1:

    cd backend
    npm install
    npm run dev

Terminal 2:

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173

## Screenshots
![Login](screenshots/login.png)
![Dashboard](screenshots/dashboard.png)
![Appliances](screenshots/appliances.png)
![History](screenshots/history.png)
![Reminders](screenshots/reminders.png)

## Testing
| Test | Expected | Result |
|---|---|---|
| Sign up with same email twice | Error message | [Pass/Fail] |
| Login with wrong password | Error message | [Pass/Fail] |
| Add, edit, delete appliance | List updates | [Pass/Fail] |
| Add service record | Status updates | [Pass/Fail] |

## Known Limitations
- No password reset or email verification
- No email or SMS reminders
- Editing or deleting a service record does not move the last service date back
- Demo data is shared by all demo users

## AI Development Experience (Code0)
### Task 1: [name]
- What I asked:
- How Code0 helped:
- What I checked myself:
- Final result:

### Task 2: [name]
(same four points)

### Task 3: [name]
(same four points)

### Task 4: [name]
(same four points)


## Live Demo
[add your Render link]