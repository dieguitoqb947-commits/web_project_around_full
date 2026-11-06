import dotenv from "dotenv"
dotenv.config()
import express from "express"
import router from "./routes/index.js"
import mongoose from "mongoose"
import cors  from "cors"
import { errorHandler } from "./middleware/error-handler.js"
import { login, createUser } from "./controllers/users.js"
import { auth } from "./middleware/auth.js"

import { loginLimiter, registerLimiter } from "./middleware/limiter.js"


const app = express()
const { PORT, MONGODB_URI, CLIENT_ORIGIN } = process.env

if (!PORT || !MONGODB_URI || !CLIENT_ORIGIN) {
  throw new Error("Faltan variables de entorno requeridas")
}

const port = Number(PORT)

app.set('trust proxy', 1)

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:3000" }));

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    data: { status: 'ok' },
    error: null,
  });
});

app.post("/signup", registerLimiter, createUser)
app.post("/signin", loginLimiter, login)
app.use(auth)
app.use(router)

app.use(errorHandler)

mongoose.connect(process.env.MONGODB_URI!, { maxPoolSize: 10})
.then(() => {
  console.warn("Conectado a MongoDB")
})
.catch((err) => {
  console.warn("Error de conexion", err)
})


app.listen(port, () => {
  console.warn(`Server running on port ${port}`)
})
