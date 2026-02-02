import autoPath from "/path.js"

const getAllUsers = (req, res) => {
  const users = autoPath()
  res.status(200).json({
    status: "200",
    count: users.length,
    data:{
      users: users,
    },
  });
    };

export default getAllUsers;