import express from "express"
import authRoutes from "./routes/authRoutes"
import userRoutes from "./routes/userRoutes"
import chatRoutes from "./routes/chatRoutes"
import messageRoutes from "./routes/messageRoutes"

let app = express()
app.use(express.json()) // for parsing application/json

app.use("/api/auth",authRoutes)
app.use("/api/users",userRoutes)
app.use("/api/chats",chatRoutes)
app.use("/api/messages",messageRoutes)

export default app