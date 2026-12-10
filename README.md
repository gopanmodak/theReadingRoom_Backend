# The Reading Room – Backend

A RESTful backend API for **The Reading Room**, a modern online bookstore application. Built with Node.js, Express.js, and MongoDB.

## 🚀 Technologies Used

- **Node.js** – JavaScript runtime
- **Express.js** – Backend framework
- **MongoDB** – NoSQL database
- **Mongoose** – MongoDB object modeling
- **JWT** – Authentication
- **bcrypt** – Password hashing
- **dotenv** – Environment variable management
- **CORS** – Cross-Origin Resource Sharing
- **Cookie Parser** – Cookie handling

## 📁 Project Structure

```text
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
├── .env
├── .gitignore
├── Server.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_BACKEND_REPOSITORY_URL
```

### 2. Navigate to Backend Directory

```bash
cd backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=8080
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 5. Run the Development Server

```bash
npm run dev
```

Or:

```bash
npm start
```

The server will run at:

```text
http://localhost:8080
```

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | (http://localhost:8080/)|
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | JWT authentication secret |

## 📦 Available Scripts

Check `package.json` for the available scripts.

## 🔒 Security

- Password hashing
- JWT-based authentication
- Environment variable protection
- Secure cookie handling

## 👨‍💻 Author

**Gopan Kumer Modak**

- GitHub: [@gopanmodak](https://github.com/gopanmodak)
- LinkedIn: [Gopan Modak](https://linkedin.com/in/gopan-modak)

---

⭐ If you find this project useful, feel free to star the repository!
