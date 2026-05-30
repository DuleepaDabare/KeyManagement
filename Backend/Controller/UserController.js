const User = require('../Model/UserModel');

//Get all Users
const getAllUsers = async (req, res, next) => {
  let users;
  try {
    users = await User.find();
  } catch (err) {
    console.log(err);
  }

  if (!users) {
    return res.status(404).json({ message: 'No Users Found' });
  }

  //Display all users
  res.status(200).json({users});
};

//Get User by ID
const getUserById = async (req, res, next) => {
  const id = req.params.id;
  let user;
  try {
    user = await User.findById(id);
  } catch (err) {
    console.log(err);
  }

  if (!user) {
    return res.status(404).json({ message: 'User Not Found' });
  }

  res.status(200).json({ user });
};

//Create User
const createUser = async (req, res, next) => {
  const { name, empId, email, password, phoneNo } = req.body;

  let existingUser;
  try {
    existingUser = await User.findOne({ email });
  } catch (err) {
    console.log(err);
  }

  if (existingUser) {
    return res.status(400).json({ message: 'User already exists with this email' });
  }

  const user = new User({
    name,
    empId,
    email,
    password,
    phoneNo
  });

  try {
    await user.save();
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: 'Unable to create user' });
  }

  res.status(201).json({ user });
};

//Update User
const updateUser = async (req, res, next) => {
  const id = req.params.id;
  const { name, empId, email, password, phoneNo } = req.body;

  let user;
  try {
    user = await User.findByIdAndUpdate(id, {
      name,
      empId,
      email,
      password,
      phoneNo
    }, { new: true });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: 'Unable to update user' });
  }

  if (!user) {
    return res.status(404).json({ message: 'User Not Found' });
  }

  res.status(200).json({ user });
};

//Delete User
const deleteUser = async (req, res, next) => {
  const id = req.params.id;
  let user;
  try {
    user = await User.findByIdAndDelete(id);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: 'Unable to delete user' });
  }

  if (!user) {
    return res.status(404).json({ message: 'User Not Found' });
  }

  res.status(200).json({ message: 'User deleted successfully' });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
