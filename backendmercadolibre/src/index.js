import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import userRoutes from './routes/users.js';
//import authRoutes from './routes/auth.js';


dotenv.config();



const app = express();
const port = process.env.PORT || 9000;

app.use(cors());

app.use(express.json());

app.use("/api",userRoutes);
//app.use("/auth",authRoutes);

app.listen(port, () => console.log("server listening on port", port));

app.get("/", (req, res) => {
    res.send("bienvenidos a mi app");
});

mongoose.connect(process.env.MONGODB_URI, {

})

.then(() => console.log(" Conectado a MongoDB Atlas"))
.catch((error) => console.error(" Error al conectar:", error));