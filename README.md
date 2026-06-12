# Authentication-service

<div align="center">
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
<img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
<img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
<img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
<img src="https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white" />
🔐 Authentication Microservice
Production-ready user authentication with JWT token rotation, secure file handling, and comprehensive user management.
Built with Node.js, Express.js, and MongoDB — featuring dual-token JWT strategy, bcrypt credential hashing, Cloudinary-integrated uploads, and layered security middleware.
</div>
✨ Features
🔐 JWT Dual-Token Authentication — Short-lived access tokens (1d) + long-lived refresh tokens (10d) with automatic rotation
🍪 HTTP-Only Cookie Transport — XSS attack prevention via secure, sameSite-strict cookies
🔒 Bcrypt Password Hashing — Automatic salt generation with credential validation
🖼️ Secure File Uploads — Avatar & cover image handling via Multer → Cloudinary with automatic cleanup
🛡️ Layered Security — Helmet headers, rate limiting (100 req/15min), CORS protection
👤 Complete User Management — Register, login, logout, password change, profile updates
📊 Channel Analytics — Subscriber counts, subscription status, watch history
🔄 Token Refresh Flow — Seamless access token renewal without re-login
📡 RESTful API Design — Consistent error handling with ApiError/ApiResponse pattern
🛠 Tech Stack
Table
Layer	Technology
Runtime	Node.js (ES Modules)
Framework	Express.js 5.x
Database	MongoDB + Mongoose ODM
Authentication	JWT (jsonwebtoken) + bcrypt
File Handling	Multer + Cloudinary SDK
Security	Helmet, express-rate-limit, CORS
Dev Tools	Nodemon, dotenv
🚀 Getting Started
Prerequisites
Node.js v18+
MongoDB instance (local or Atlas)
Cloudinary account
1. Clone & Install
bash
Copy
git clone <your-repo-url>
cd auth-microservice
npm install
2. Configure Environment
Create a .env file in the root directory:
env
Copy
PORT=8000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname

ACCESS_TOKEN_SECRET=your_random_secret_key_min_32_chars
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_different_random_secret_key
REFRESH_TOKEN_EXPIRY=10d

CORS_ORIGIN=http://localhost:3000

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_secret_key
⚠️ Never commit .env to GitHub! It's already in .gitignore.
3. Run the Server
bash
Copy
# Development (with hot reload)
npm run dev

# Production
npm start
Server starts at http://localhost:8000
📁 Project Structure
plain
Copy
src/
├── controllers/          # Business logic & request handlers
│   ├── user.controller.js
│   ├── video.controller.js
│   ├── subscription.controller.js
│   ├── comment.controller.js
│   ├── like.controller.js
│   └── dashboard.controller.js
├── models/               # Mongoose schemas & models
│   ├── user.model.js
│   ├── video.model.js
│   ├── subscription.model.js
│   ├── comment.model.js
│   ├── like.model.js
│   ├── tweet.model.js
│   └── playlist.model.js
├── routes/               # API route definitions
│   ├── user.routes.js
│   ├── video.routes.js
│   ├── subscription.routes.js
│   ├── comment.routes.js
│   ├── like.routes.js
│   └── dashboard.routes.js
├── middleware/           # Custom Express middleware
│   ├── auth.middleware.js
│   └── multer.middleware.js
├── utils/                # Reusable helpers
│   ├── ApiError.js
│   ├── ApiResponse.js
│   ├── asyncHandler.js
│   └── cloudinary.js
├── db/                   # Database connection
│   └── index.js
├── app.js                # Express app setup
└── server.js             # Entry point
📡 API Reference
Base URL: /api/v1
🔓 Authentication Routes (/users)
Table
Method	Endpoint	Description	Auth Required
POST	/users/register	Register with avatar & cover image	❌
POST	/users/login	Authenticate, receive tokens	❌
POST	/users/refresh-token	Rotate access token	❌
POST	/users/logout	Invalidate session	✅
POST	/users/change-password	Update password	✅
GET	/users/current-user	Fetch profile	✅
PATCH	/users/update-account	Update name/email	✅
PATCH	/users/avatar	Upload new avatar	✅
PATCH	/users/cover-image	Upload new cover	✅
GET	/users/channel/:username	Get channel profile	✅
GET	/users/watch-history	Get watch history	✅
POST	/users/watch-history/:videoId	Add to history	✅
DELETE	/users/watch-history	Clear history	✅
🎬 Video Routes (/videos)
Table
Method	Endpoint	Description	Auth Required
GET	/videos	Get all videos (paginated, searchable)	❌
GET	/videos/:videoId	Get single video	✅
GET	/videos/channel/:username	Get channel videos	❌
POST	/videos	Publish new video	✅
PATCH	/videos/:videoId	Update video	✅
DELETE	/videos/:videoId	Delete video	✅
PATCH	/videos/toggle/publish/:videoId	Toggle publish status	✅
📊 Dashboard Routes (/dashboard)
Table
Method	Endpoint	Description	Auth Required
GET	/dashboard/stats	Channel statistics	✅
GET	/dashboard/videos	Creator's videos	✅
💬 Comment Routes (/comments)
Table
Method	Endpoint	Description	Auth Required
GET	/comments/:videoId	Get video comments	❌
POST	/comments/:videoId	Add comment	✅
PATCH	/comments/c/:commentId	Update comment	✅
DELETE	/comments/c/:commentId	Delete comment	✅
❤️ Like Routes (/likes)
Table
Method	Endpoint	Description	Auth Required
POST	/likes/toggle/v/:videoId	Toggle video like	✅
POST	/likes/toggle/c/:commentId	Toggle comment like	✅
GET	/likes/videos	Get liked videos	✅
🔔 Subscription Routes (/subscriptions)
Table
Method	Endpoint	Description	Auth Required
POST	/subscriptions/c/:channelId	Toggle subscribe	✅
GET	/subscriptions/c/:channelId	Check subscription status	✅
GET	/subscriptions/u/:channelId	Get channel subscribers	❌
GET	/subscriptions/user/:subscriberId	Get subscribed channels	❌
🔑 Authentication Flow
plain
Copy
POST /users/register
  └──> Creates user, returns 201

POST /users/login
  └──> Returns access_token (1d) + refresh_token (10d) as HTTP-only cookies

API Requests
  └──> Header: Authorization: Bearer <access_token>
       OR Cookie: accessToken=<token>

Token Expired (401)
  └──> POST /users/refresh-token
       └──> Cookie: refreshToken=<token>
            └──> Returns new access_token + refresh_token pair

Logout
  └──> POST /users/logout
       └──> Clears cookies, invalidates refresh token in DB
🛡️ Security Implementation
Table
Feature	Implementation	Purpose
Password Hashing	bcrypt with salt rounds 10	Secure credential storage
Token Strategy	Dual JWT (access + refresh)	Stateless auth with rotation
Cookie Security	httpOnly, secure, sameSite=strict	XSS & CSRF protection
Rate Limiting	100 requests / 15 minutes	Brute-force prevention
Security Headers	Helmet middleware	Common attack mitigation
Input Validation	Manual + Mongoose validation	Injection prevention
File Upload	Multer temp → Cloudinary → cleanup	Secure file handling
🧪 Testing with cURL
Register User
bash
Copy
curl -X POST http://localhost:8000/api/v1/users/register \
  -H "Content-Type: multipart/form-data" \
  -F "fullName=John Doe" \
  -F "email=john@example.com" \
  -F "username=johndoe" \
  -F "password=securepassword" \
  -F "avatar=@/path/to/avatar.jpg" \
  -F "coverImage=@/path/to/cover.jpg"
Login
bash
Copy
curl -X POST http://localhost:8000/api/v1/users/login \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com", "password": "securepassword"}' \
  -c cookies.txt
Access Protected Route
bash
Copy
curl -X GET http://localhost:8000/api/v1/users/current-user \
  -b cookies.txt
Refresh Token
bash
Copy
curl -X POST http://localhost:8000/api/v1/users/refresh-token \
  -b cookies.txt
⚠️ Error Response Format
All errors follow a consistent structure:
JSON
Copy
{
  "success": false,
  "statusCode": 400,
  "message": "Descriptive error message",
  "errors": []
}
🚀 Deployment
Render (Recommended)
Push code to GitHub
Connect Render → New Web Service → Select repo
Add environment variables in Render dashboard
Use MongoDB Atlas for database
Deploy!
Environment Variables for Production
env
Copy
NODE_ENV=production
PORT=8000
MONGODB_URI=mongodb+srv://...
ACCESS_TOKEN_SECRET=<strong_random_string>
REFRESH_TOKEN_SECRET=<different_strong_string>
CORS_ORIGIN=https://yourfrontend.com
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_SECRET_KEY=...
🧪 Development Scripts
bash
Copy
npm run dev     # Start with nodemon (hot reload)
npm start       # Start production server
📚 Learning Outcomes
This project demonstrates:
JWT Authentication with token rotation strategy
Middleware composition for reusable auth guards
MongoDB aggregation pipelines for complex queries
File upload security with cloud storage integration
Error handling patterns for consistent API responses
Rate limiting & security headers for production readiness
📄 License
Distributed under the MIT License.
<div align="center">
Built with ❤️ using Node.js & Express
This is a production-focused authentication service. For enterprise use, consider adding: Redis for session store, Winston for logging, Jest for testing, and Docker for containerization.
</div>
