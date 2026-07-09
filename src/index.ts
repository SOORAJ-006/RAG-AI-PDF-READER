import dotenv from 'dotenv'
import app, { server } from "./app.js";

dotenv.config()

const port = process.env.PORT || 5000
server.listen(port, () => {
    console.log(`server running on htpp://localhost:${port}`)
})