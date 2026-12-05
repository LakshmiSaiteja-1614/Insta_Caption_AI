# 📸 InstaCaption AI
### AI-Powered Instagram Caption, Hashtag & Image-to-Caption Generator

**Open Innovation Project 22**

InstaCaption AI is an AI-powered web application designed to help users create engaging Instagram captions and relevant hashtags effortlessly. It can also analyze uploaded images and generate captions based on their visual content.

The application provides a modern, animated glassmorphism interface with user authentication, caption history, saved captions, and CSV export functionality.

---

## 🚀 Key Features

- **AI Caption Generator:** Generate creative Instagram captions using AI.
- **Hashtag Generator:** Generate relevant hashtags for social media posts.
- **Image-to-Caption:** Upload an image and generate a caption based on its content.
- **User Authentication:** Register, log in, and manage your account.
- **Caption History:** View previously generated captions.
- **Save Captions:** Save your favorite captions for future use.
- **CSV Export:** Export saved captions and history into CSV format.
- **Modern UI:** Animated glassmorphism design with a responsive interface.
- **Local Database:** Store user information and captions using SQLite.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML, CSS, JavaScript | Frontend development |
| Node.js | Backend runtime |
| Express.js | Server and API development |
| SQLite | Local database storage |
| Gemini API | AI caption and image generation |
| JWT | User authentication |
| bcryptjs | Password hashing |
| dotenv | Environment configuration |
| Postman | API testing |

---

## 📂 Project Structure

```text
InstaCaptionAI/
│
├── public/                 # Frontend files
├── data/                   # Local SQLite database
├── server.js               # Main application server
├── package.json            # Project dependencies
├── package-lock.json       # Dependency versions
├── .env.example            # Environment variable template
├── .gitignore              # Git ignored files
├── README.md               # Project documentation
└── ...                     # Other application files
```

---

## 💻 Installation and Setup

Follow these steps to run InstaCaption AI on your computer.

### Step 1: Install Node.js

Download and install Node.js version 20 or later.

Official website: https://nodejs.org/

### Step 2: Download the Project

Clone the GitHub repository:

```bash
git clone https://github.com/LakshmiSaiteja-1614/InstaCaptionAI.git
```

Navigate into the project folder:

```bash
cd InstaCaptionAI
```

### Step 3: Install Dependencies

Run the following command:

```bash
npm install
```

This installs all required project dependencies.

### Step 4: Configure Environment Variables

Create a `.env` file by copying the example file.

**For macOS / Linux:**

```bash
cp .env.example .env
```

**For Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

Open `.env` and configure:

```env
JWT_SECRET=your_random_secret_of_at_least_32_characters
GEMINI_API_KEY=your_gemini_api_key
```

Get your Gemini API key here:

https://aistudio.google.com/apikey

**Important:** Never upload your `.env` file or expose your API key publicly.

### Step 5: Start the Application

Run:

```bash
npm start
```

### Step 6: Open the Website

Open your browser and visit:

http://localhost:8000

Register an account and start generating Instagram captions!

---

## 📱 How to Use the Application

1. Open the InstaCaption AI website.
2. Create a new account or log in.
3. Enter a description of your Instagram post.
4. Select the caption generation option.
5. Generate creative captions and relevant hashtags.
6. Upload an image to generate an image-based caption.
7. Save your favorite captions.
8. Access your previous captions through history.
9. Export your saved content as a CSV file.

---

## 🗄️ Database Information

InstaCaption AI uses SQLite for local database management.

- Database initialization happens automatically when the application starts.
- User accounts and generated captions are stored locally.
- Database location: `data/instacaption.sqlite`
- No separate database server or MongoDB Atlas account is required.

The database and its SQLite journal files are excluded from Git.

---

## 🧪 API Testing

The application includes a Postman collection for API testing.

Testing process:

1. Open Postman.
2. Import the included Postman collection.
3. Start the InstaCaption AI server.
4. Register or log in to obtain an authentication token.
5. Set the token in the Postman collection as required.
6. Send API requests and verify the responses.

The application also provides a health-check endpoint:

```text
GET /api/health
```

---

## ☁️ Deployment

InstaCaption AI can be deployed using a Node.js-compatible hosting provider.

General deployment configuration:

| Configuration | Value |
|---|---|
| Build Command | `npm install` |
| Start Command | `npm start` |
| Runtime | Node.js 20+ |
| Required Environment Variables | `JWT_SECRET`, `GEMINI_API_KEY` |

**Database note:** Configure persistent storage for the SQLite database at `data/instacaption.sqlite` if the hosting provider uses an ephemeral filesystem.

---

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Sensitive configuration is stored in environment variables.
- API keys should never be committed to GitHub.
- `.env` and local database files should remain excluded from version control.

---

## 🤖 AI Disclosure

AI tools assisted in developing the application source code and documentation. The application should be reviewed and tested before production use.

---

## 🎯 Project Objective

The main objective of InstaCaption AI is to simplify Instagram content creation through artificial intelligence. It helps users save time, generate engaging captions, discover relevant hashtags, and create descriptions from images through a simple and user-friendly platform.

---

## 👨‍💻 Project Information

**Project Name:** InstaCaption AI  
**Project Category:** Open Innovation  
**Project Number:** 22  
**Repository:** https://github.com/LakshmiSaiteja-1614/InstaCaptionAI

---

⭐ If you find this project interesting, consider giving the repository a star!
<img width="2560" height="1664" alt="image" src="https://github.com/user-attachments/assets/a9d2739a-6a8e-41fa-9e6a-e4e1a43d7ca0" />
