
import autoPath from "./path";
    const updateUser = (req, res) => {
      const users = autoPath();
      const userId = req.params.id * 1;


      const userToUpdate = users.find((user) => user.id === userId);

       if (!userToUpdate) return res.status(404).json({ status: "Failed", message: "User with ID ${userId} does not exist in the database!" });

      const userIndex = users.indexOf(userToUpdate);
        
      users[userIndex] = Object.assign(userToUpdate, req.body);
        res.json(users[userIndex]);
        //Updating the database 
      fs.writeFile("./data/users.json", JSON.stringify(users), (err) => {
        if (err) {
          res.status(401).json({status: "Failed", message: "Failed to update database"});
        } else{
          res.status(200).json({
            status: "success",
            data: {
              user: userToUpdate,
            }
          })
        }
      })
    }

    export default updateUser.js