const Key = require('../Model/KeyModel');
const User = require('../Model/UserModel');

//Get all Keys
const getAllKeys = async (req, res, next) => {
  let keys;
  try {
    keys = await Key.find().populate('currentlyHandlingPerson').populate('lastHandlingPerson');
  } catch (err) {
    console.log(err);
  }

  if (!keys) {
    return res.status(404).json({ message: 'No Keys Found' });
  }

  res.status(200).json({ keys });
};

//Get Key by ID
const getKeyById = async (req, res, next) => {
  const id = req.params.id;
  let key;
  try {
    key = await Key.findById(id).populate('currentlyHandlingPerson').populate('lastHandlingPerson');
  } catch (err) {
    console.log(err);
  }

  if (!key) {
    return res.status(404).json({ message: 'Key Not Found' });
  }

  res.status(200).json({ key });
};

//Create Key
const createKey = async (req, res, next) => {
  const { keyNumber, slotNumber, available } = req.body;

  let existingKey;
  try {
    existingKey = await Key.findOne({ keyNumber });
  } catch (err) {
    console.log(err);
  }

  if (existingKey) {
    return res.status(400).json({ message: 'Key already exists with this key number' });
  }

  const key = new Key({
    keyNumber,
    slotNumber,
    available: available !== undefined ? available : true
  });

  try {
    await key.save();
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: 'Unable to create key' });
  }

  res.status(201).json({ key });
};

//Update Key
const updateKey = async (req, res, next) => {
  const id = req.params.id;
  const { keyNumber, slotNumber, available, currentlyHandlingPerson, lastHandlingPerson } = req.body;

  let key;
  try {
    key = await Key.findByIdAndUpdate(id, {
      keyNumber,
      slotNumber,
      available,
      currentlyHandlingPerson,
      lastHandlingPerson
    }, { new: true }).populate('currentlyHandlingPerson').populate('lastHandlingPerson');
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: 'Unable to update key' });
  }

  if (!key) {
    return res.status(404).json({ message: 'Key Not Found' });
  }

  res.status(200).json({ key });
};

//Delete Key
const deleteKey = async (req, res, next) => {
  const id = req.params.id;
  let key;
  try {
    key = await Key.findByIdAndDelete(id);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: 'Unable to delete key' });
  }

  if (!key) {
    return res.status(404).json({ message: 'Key Not Found' });
  }

  res.status(200).json({ message: 'Key deleted successfully' });
};

module.exports = {
  getAllKeys,
  getKeyById,
  createKey,
  updateKey,
  deleteKey
};
