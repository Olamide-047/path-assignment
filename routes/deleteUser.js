import autoPath from "./path";

const deleteUser = (req, res) => {
  const users = autoPath();
  const userId = req.params.id * 1;

  const userToDelete = users.find(user => user.id === userId);

  if (!userToDelete) {
    return res.status(404).json({
      status: "Failed",
      message: `User with ID ${userId} does not exist in the database!`
    });
  }

      const userIndex = users.indexOf(userToDelete);

        users.splice(userIndex, 1);
          fs.writeFile( "./data/users.json", JSON.stringify(users), (err) => {
    if (err) {
      res.status(401).json({
        status: "Failed",
        message: "Failed to update database"
      });
    } else {
      res.status(204).json({
        status: "success",
        user: null
      });
    }
  });
};







export default deleteUser;