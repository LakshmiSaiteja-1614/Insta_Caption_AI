# InstaCaption AI
Open Innovation project 22. Instagram caption, hashtag and image-to-caption generator with animated glassmorphism UI, authentication, history, saved captions and CSV export.

## Run locally
1. Install Node.js 20+. The app creates and manages a local SQLite database automatically; no database server or Atlas account is needed.
2. Run `npm install` in this folder.
3. Copy `.env.example` to `.env` (`cp .env.example .env` on Mac, `Copy-Item .env.example .env` in PowerShell).
4. Set a random JWT_SECRET of at least 32 characters and GEMINI_API_KEY. Get your key from https://aistudio.google.com/apikey. The example uses `gemini-3.5-flash-lite`; restart the server after changing `.env`. Never commit `.env`.
5. Run `npm start` and open http://localhost:8000.
6. Register, enter a description, generate, save, preview and export. Upload an image to test multimodal generation. Users and captions are stored in `data/instacaption.sqlite`; the file and its SQLite journal files are created automatically and excluded from Git.

## Deploy
Push to GitHub and create a Node web service, with build command `npm install` and start command `npm start`. Add `JWT_SECRET` and `GEMINI_API_KEY` in the hosting provider's environment settings. Because SQLite stores data in a local file, configure persistent storage at the database path if the host uses ephemeral filesystems. Check `/api/health`.

## Testing
The local SQLite database is initialized automatically on startup. Live Gemini requests require your API key. Import the included Postman collection and set its token after login.

## AI disclosure
AI assisted in creating the source code and documentation. Review and test the project before submission.
