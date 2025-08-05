import express from 'express';
const router = express.Router();

router.post("/login", (req, res) => {
  res.send("Inicio de sesión");
});


export default router;
