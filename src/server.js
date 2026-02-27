require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
const authRoutes = require("./routes/authRoutes");

// Conectar DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

// Ruta base de prueba
app.get("/", (req, res) => {
  res.json({ message: "API Angular Lab Auth funcionando 🚀" });
});

// Puerto
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🔥 Server corriendo en puerto ${PORT}`);
});