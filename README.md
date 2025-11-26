# Simple Chat

A simple, real-time chat application where you and your friends can chat together online. No email or registration required - just pick a username, choose a room, and start chatting!

## Features

- 30 separate chat rooms
- Real-time messaging with Socket.io
- No authentication required
- Shows who's typing
- User join/leave notifications
- Shows number of online users per room
- Clean and responsive design

## Installation

1. Clone this repository
2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

4. Open your browser and go to `http://localhost:3000`

## How to Use

1. Enter a username
2. Select one of the 30 available chat rooms
3. Start chatting with your friends in that room!

Each room is independent - users in different rooms cannot see each other's messages. You and your friends can agree on a specific room number to meet up!

## Deployment

### Deploy to Heroku

1. Create a Heroku account and install Heroku CLI
2. Login to Heroku:
```bash
heroku login
```

3. Create a new Heroku app:
```bash
heroku create your-app-name
```

4. Push to Heroku:
```bash
git push heroku main
```

5. Open your app:
```bash
heroku open
```

### Deploy to Render

1. Create a Render account
2. Click "New +" and select "Web Service"
3. Connect your GitHub repository
4. Use these settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Click "Create Web Service"

### Deploy to Railway

1. Create a Railway account
2. Click "New Project" > "Deploy from GitHub repo"
3. Select your repository
4. Railway will automatically detect and deploy your app

## Share with Friends

Once deployed, share the URL with your friends and start chatting!

## Technology Stack

- Node.js
- Express.js
- Socket.io
- HTML/CSS/JavaScript

## License

MIT
