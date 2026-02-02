import autoPath from "./path";

const createUser = (req, res) => {
    const users = autoPath();
    const newUserId = users[users.length -1].id + 1;
    const newUser = Object.assign({id: newUserId}, req.body);

    users.push(newUser);

    fs.writeFile("./data/users.json", JSON.stringify(users), (err) => {
        if (err) {
            res.send(err)
        } else{
            res.status(201).json({
                status: "success",
                data: {
                    user: newUser
                }
            })
        }
    })
}

export default createUser;