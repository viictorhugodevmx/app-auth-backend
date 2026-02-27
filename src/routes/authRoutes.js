const express = require("express");
const { register, login } = require("../controllers/authController");
const { protect, authorize } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Ruta protegida funcionando 🔐",
    user: req.user,
  });
});

router.get(
  "/admin-only",
  protect,
  authorize("admin"),
  (req, res) => {
    res.json({
      message: "Bienvenido Admin 🔥",
    });
  }
);

module.exports = router;