const express = require('express')
const {database} = require("./config/database.js")
const userRoute = require('./routes/users.routes.js')
const app = express()
app.use(express.json())

async function start() {
    await database()
    app.use(userRoute)
	app.listen(3000, () => console.log('*3000'))
}
start()
