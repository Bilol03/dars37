const mongoose = require("mongoose")

async function database() {
	try {
		mongoose.connect('mongodb://localhost:27017/dars37')
		console.log('*Connected to database')
	} catch (err) {
		console.log('Error while connecting to database')
	}
}
module.exports = {
    database
}