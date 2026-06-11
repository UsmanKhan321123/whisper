import app from "./src/app"
import {connectDb} from "./src/config/database"

const port = process.env.PORT || 3000
connectDb().then(() => {
    app.listen(port, () => {
        console.log(`Server is running on port ${process.env.PORT || 3000}`)
    })
})