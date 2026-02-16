# 🍽️ Restaurant Management System

A full-stack PERN application for managing restaurants and their stations/tables.

## 🚀 Features

- ✅ Manage multiple restaurants
- ✅ Add stations/tables for each restaurant
- ✅ Real-time status updates (Available/Occupied/Reserved)
- ✅ Beautiful responsive UI
- ✅ Full CRUD operations

## 🛠️ Tech Stack

**Frontend:**
- React.js
- React Router
- Axios
- CSS3

**Backend:**
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL

## 📦 Installation

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- pgAdmin 4 (optional, for database management)

### Setup Instructions

1. **Clone the repository:**
```bash
   git clone https://github.com/SakinduPabasara/pern-restaurant-app.git
   cd pern-restaurant-app
```

2. **Setup Backend:**
```bash
   cd server
   npm install
```

3. **Configure Database:**
   - Create a PostgreSQL database named `restaurant_db`
   - Copy `.env.example` to `.env`
   - Update `DATABASE_URL` with your PostgreSQL credentials

4. **Run Migrations:**
```bash
   npx prisma migrate dev
   npx prisma generate
```

5. **Start Backend:**
```bash
   npm run dev
```

6. **Setup Frontend:**
```bash
   cd ../client
   npm install
   npm start
```

## 🔑 Environment Variables

Create a `.env` file in the `server` folder:
```env
DATABASE_URL="postgresql://postgres:admi123@localhost:5432/restaurant_db"
PORT=5000
```

## 📸 Screenshots

(Add screenshots here after deployment)

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📝 License

MIT License

## 👨‍💻 Author

Sakindu - https://github.com/SakinduPabasara

---
