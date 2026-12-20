<div align="center">

# ✨ MERN Blog

### A Modern Full-Stack Blogging Platform

[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome">
</p>

---

*A beautifully crafted blogging platform where writers share their stories and readers discover new perspectives.*

</div>

<br>

## 🎯 Overview

A fully functional blog application built with the **MERN** stack. Create, share, and discover amazing content with a seamless user experience.

<br>

## ✨ Features

<table>
<tr>
<td width="50%">

### 👤 User Management
- 🔐 Secure registration & login
- 📝 Create & publish blog posts
- ✏️ Edit & delete your content
- 🖼️ Customizable profile & avatar
- 📊 Personal dashboard

</td>
<td width="50%">

### 📰 Blog System
- 📖 Rich text editor
- 🏷️ Category & tag filtering
- 📄 Pagination support
- 👁️ Author details & timestamps
- 🔍 Search functionality

</td>
</tr>
<tr>
<td width="50%">

### 🔒 Security
- 🎫 JWT authentication
- 👥 Role-based access (Reader/Author)
- 🛡️ Protected API routes
- 🔑 Bcrypt password hashing

</td>
<td width="50%">

### 🛠️ Admin Panel
- 📋 Manage all users & posts
- 🗑️ Remove inappropriate content
- 📈 Platform oversight
- ⚙️ System configuration

</td>
</tr>
</table>

<br>

## 🛠️ Tech Stack

<table>
<tr>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=mongodb" width="48" height="48" alt="MongoDB" />
<br><strong>MongoDB</strong>
<br><sub>Database</sub>
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=express" width="48" height="48" alt="Express" />
<br><strong>Express</strong>
<br><sub>Backend</sub>
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=react" width="48" height="48" alt="React" />
<br><strong>React</strong>
<br><sub>Frontend</sub>
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=nodejs" width="48" height="48" alt="Node.js" />
<br><strong>Node.js</strong>
<br><sub>Runtime</sub>
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=redux" width="48" height="48" alt="Redux" />
<br><strong>Redux</strong>
<br><sub>State</sub>
</td>
</tr>
</table>

| Technology | Purpose |
|:-----------|:--------|
| **Mongoose** | MongoDB object modeling |
| **JWT** | Secure token authentication |
| **Cloudinary** | Image hosting & optimization |
| **Multer** | File upload handling |
| **Bcrypt** | Password encryption |

<br>

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MongoDB Atlas account or local MongoDB
- Cloudinary account

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/blogging-website.git
cd blogging-website

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Environment Setup

Create `.env` in the `backend` folder:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_secret_key
JWT_EXPIRES=7d
COOKIE_EXPIRE=7
FRONTEND_URL=http://localhost:5173
CLOUDINARY_CLIENT_NAME=your_cloud_name
CLOUDINARY_CLIENT_API=your_api_key
CLOUDINARY_CLIENT_SECRET=your_api_secret
```

### Run the Application

```bash
# Start backend (from backend folder)
npm run dev

# Start frontend (from frontend folder)
npm run dev
```

<br>

## 📁 Project Structure

```
blogging-website/
├── 📂 backend/
│   ├── 📂 controllers/     # Route handlers
│   ├── 📂 database/        # DB connection
│   ├── 📂 middlewares/     # Auth & error handling
│   ├── 📂 models/          # Mongoose schemas
│   ├── 📂 routes/          # API routes
│   └── 📄 app.js           # Express app
│
├── 📂 frontend/
│   ├── 📂 src/
│   │   ├── 📂 components/  # React components
│   │   ├── 📂 pages/       # Page components
│   │   └── 📂 redux/       # State management
│   └── 📄 index.html
│
└── 📄 README.md
```

<br>

## 🔗 API Endpoints

<details>
<summary><strong>👤 User Routes</strong></summary>

| Method | Endpoint | Description |
|:-------|:---------|:------------|
| `POST` | `/api/user/register` | Register new user |
| `POST` | `/api/user/login` | User login |
| `GET` | `/api/user/logout` | User logout |
| `GET` | `/api/user/myprofile` | Get profile |

</details>

<details>
<summary><strong>📝 Blog Routes</strong></summary>

| Method | Endpoint | Description |
|:-------|:---------|:------------|
| `POST` | `/api/blog/post` | Create blog |
| `GET` | `/api/blog/all` | Get all blogs |
| `GET` | `/api/blog/:id` | Get single blog |
| `PUT` | `/api/blog/update/:id` | Update blog |
| `DELETE` | `/api/blog/delete/:id` | Delete blog |

</details>

<br>

## 🧪 Demo Credentials

| Role | Email | Password |
|:-----|:------|:---------|
| **Author** | `ahmed.khan@example.com` | `Password123` |
| **Reader** | `zainab.shah@example.com` | `Password123` |

<br>

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<br>

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

<br>

---

<div align="center">

**Made with ❤️ using the MERN Stack**

<br>

⭐ Star this repo if you find it helpful!

</div>
