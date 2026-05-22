# AI Chatbot Assistant

AI Chatbot Assistant is a MERN stack web application that provides intelligent real-time responses using AI APIs. The project includes authentication, chat history, secure backend integration, and a responsive user interface.

---

## Features

- User Signup & Login
- AI Chatbot Integration
- Real-time Chat
- Secure Authentication using JWT
- Chat History
- Responsive Design
- REST API Integration

---

## Technologies Used

### Frontend
- React.js
- CSS
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Authentication
- JWT
- Cookies

---

## Installation

### Clone Repository

```bash
git clone <your-github-link>
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

### Backend Setup

```bash
cd server
npm install
npm start
```

---

## Environment Variables

Create a `.env` file inside server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key
```

---

## API Routes

| Method | Route | Description |
|---|---|---|
| POST | /api/auth/signup | Register User |
| POST | /api/auth/login | Login User |

---

## Project Structure

```bash
client/
server/
routes/
controllers/
models/
middleware/
```

---

## Future Improvements

- Voice Input
- Image Upload Support
- Multiple AI Models
- Dark Mode
- Chat Export Feature

---

## Author

Praveen Pathak
