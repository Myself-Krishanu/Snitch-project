import express from "express"
import authRouter from "../routes/auth.routes.js"
import productRouter from "../routes/product.routes.js"
import cookie from "cookie-parser"


const app = express()

app.use(express.json())
app.use(cookie())

app.use("/api/auth",authRouter)
app.use("/api/product/",productRouter)


export default app