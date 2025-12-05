const express = require('express')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())

async function start() {
	mongoose.connect('mongodb://localhost:27017/dars37')
	console.log('*Connected to database')

	const userSchema = new mongoose.Schema({
		name: String,
		age: Number,
		phone: Number,
		password: String,
	})

	const userModel = mongoose.model('user', userSchema)

	app.get('/users', async (req, res) => {
		let data = await userModel.find()
		res.json({
			message: 'Success',
			data,
		})
	})

	app.get('/users/:id', async (req, res) => {
		const id = req.params.id
		console.log(id)
		let data = await userModel.findById({
			_id: id,
		})

		res.json({
			message: 'Success',
			data,
		})
	})

	app.post('/users', async (req, res) => {
		let { name, age, phone, password } = req.body
		let newUser = new userModel({
			name,
			age,
			phone,
			password,
		})
		newUser.save()
		res.json({
			message: 'Success',
			data: newUser,
		})
	})

	app.put('/users/:id', async (req, res) => {
		id = req.params.id
		let data = req.body

		let result = await userModel.findOneAndUpdate({ _id: id }, data)
		res.json({
			message: 'Success',
			data: result,
		})
	})

	app.delete('/users/:id', async (req, res) => {
		id = req.params.id
        let result = await userModel.findOneAndDelete({_id: id})
        if(!result) return res.json({
			message: 'User not exist or already deleted',

		})
		res.json({
			message: 'Success',
			data: result,
		})
	})

	app.listen(3000, () => console.log('*3000'))
}
start()
