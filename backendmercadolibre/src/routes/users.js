import express from "express";
import bcrypt from "bcrypt";
import User from "../models/users.js";

const router = express.Router();

// Crear usuario
router.post("/users", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: "Todos los campos son obligatorios" });

  try {
    if (await User.findOne({ email }))
      return res.status(409).json({ error: "El correo ya está registrado" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    const { password: _, ...userData } = user.toObject();
    res.status(201).json({ message: "Usuario creado", user: userData });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Obtener todos los usuarios
router.get("/users", async (_req, res) => {
  try {
    const users = await User.find({}, "-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener un usuario
router.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json(user);
  } catch {
    res.status(400).json({ error: "ID inválido" });
  }
});

// Actualizar un usuario
router.put("/users/:id", async (req, res) => {
  const { name, email, password } = req.body;
  const update = { ...(name && { name }), ...(email && { email }) };

  if (password) update.password = await bcrypt.hash(password, 10);

  try {
    const user = await User.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
      select: "-password",
    });
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json({ message: "Usuario actualizado", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Eliminar un usuario
router.delete("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json({ message: "Usuario eliminado" });
  } catch {
    res.status(400).json({ error: "ID inválido" });
  }
});

export default router;