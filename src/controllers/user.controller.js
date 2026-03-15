const userService = require("../services/user.service");
const store = require("../data/store");

const getAllUsers = (req, res) => {
  const users = userService.getAllUsers();
  res.status(200).json(users);
};

const getUserById = (req, res) => {
  const users = store.users;
  const user = users.find((user) => user.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.status(200).json(user);
};

const createUser = async (req, res) => {
  try {
    // Basic validation
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }

    // Call the service function with req and res
    await userService.createUser(req, res);
  } catch (error) {
    console.error("Error creating user:", error);
    // Only send error if response hasn't been sent yet
    if (!res.headersSent) {
      res.status(500).json({ error: "Failed to create user", message: error.message });
    }
  }
};

const updateUser = (req, res) => {
  const { name, email } = req.body;

  const updatedUser = userService.updateUser(req.params.id, { name, email });

  if (!updatedUser) {
    return res.status(404).json({ error: "User not found" });
  }

  res.status(200).json(updatedUser);
};

const deleteUser = (req, res) => {
  const success = userService.deleteUser(req.params.id);

  if (!success) {
    return res.status(404).json({ error: "User not found" });
  }

  // 200 OK with a message or 204 No Content
  res.status(200).json({ message: "User deleted successfully" });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};