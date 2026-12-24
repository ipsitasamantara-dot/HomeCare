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

### Task 1: Understanding the project
- What I asked: Explain how this project works, from the React page to MongoDB.
- How Code0 helped: It read my files and explained the flow: page, api.js, route, controller, model, MongoDB.
- What I checked myself: I opened api.js, server.js and the controller and followed the "add appliance" steps.
- Final result: [write: it matched my code / what was different]

![Task 1](screenshots/code0-task1.png)

### Task 2: Reviewing login and sign up
- What I asked: Review authController.js and authMiddleware.js and suggest one small improvement.
- How Code0 helped: It explained password hashing and tokens, and suggested cleaning the email once in signup and using it everywhere.
- What I checked myself: I tried a wrong password and signed up twice with the same email.
- Final result: [Pass/Fail]. I have not applied the suggestion, because emails are already saved in lowercase.

![Task 2](screenshots/code0-task2.png)

### Task 3: Test cases for appliances
- What I asked: Give me test cases for adding, editing and deleting an appliance, including wrong inputs.
- How Code0 helped: It gave test ideas and Node test scripts.
- What I checked myself: I saw that some scripts were wrong (status is calculated in the controller, and updateOne does not validate by default), so I tested on the website.
- Final result: Add [Pass/Fail], edit [Pass/Fail], delete [Pass/Fail], empty name [Pass/Fail], interval 0 [Pass/Fail].

![Task 3](screenshots/code0-task3.png)

### Task 4: Showing the rupee sign
- What I asked: Show ₹ before the cost in Service History.
- How Code0 helped: It changed one line in ServiceHistory.jsx.
- What I checked myself: I opened the Service History page and looked at the cost column.
- Final result: [Pass/Fail]

![Task 4](screenshots/code0-task4.png)

### Website Live Link  
[https://homecare-z5jm.onrender.com   ](https://homecare-z5jm.onrender.com/#/)

