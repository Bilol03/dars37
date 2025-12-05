const userModel = require('../models/users.model.js')
const GET = async (req, res) => {
	let data = await userModel.find()
	res.json({
		message: 'Success',
		data,
	})
}

const GET_BY_ID = async (req, res) => {
	const id = req.params.id

	let data = await userModel.findById({
		_id: id,
	})
    if(!data)  return res.json({
		message: 'User not found'
	})
	res.json({
		message: 'Success',
		data,
	})
}

const POST = async (req, res) => {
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
}

const UPDATE = async (req, res) => {
	id = req.params.id
	let data = req.body

	let result = await userModel.findOneAndUpdate({ _id: id }, data)
	res.json({
		message: 'Success',
		data: result,
	})
}

const DELETE = async (req, res) => {
	id = req.params.id
	let result = await userModel.findOneAndDelete({ _id: id })
	if (!result)
		return res.json({
			message: 'User not exist or already deleted',
		})
	res.json({
		message: 'Success',
		data: result,
	})
}


module.exports = {
    GET,
    GET_BY_ID,
    POST,
    UPDATE,
    DELETE
}