import express from "express"
import router from "./routes/index.js"
import mongoose from "mongoose"
import { errorHandler } from "./middleware/error-handler.js"


const app = express()
const PORT = 3001

mongoose.connect("mongodb://localhost:27017/aroundb")
.then(() => {
  console.warn("Conectado a MongoDB")
})
.catch((err) => {
  console.warn("Error de conexion", err)
})

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use((req, res, next) => {
  req.user = {
    _id: "6abedb61a4f9630e941205ae",
  };

  next();
});

app.use(router)

app.use(errorHandler)



app.listen(PORT, () => {
  console.warn(`Server running on port ${PORT}`)
})
