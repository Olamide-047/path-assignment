   import express from "express";
   import updateUser from "./routes/updateUser.js";
   import deleteUser from "./routes/deleteUser.js";
   import getAllUsers from "./routes/getAllUsers.js";
   import createUser from "./routes/createUser.js";
   import morgan from "morgan";



    const port = 5000;


    const app = express();

    const userRouter = express.Router();

    const logger = (req, res, next) => {
      console.log("Custom MIddleware activated");
      next();
      
    }


    app.use(express.json());
    app.use(logger);
    app.use(morgan('dev'))

    userRouter.route
              .get(getAllUsers)
              .post(createUser)

    userRouter.route("/:id")
              .put(updateUser)
              .patch(updateUser)
              .delete(deleteUser)

  app.use("/api/v1/users", userRouter)

  app.listen(port, () => {
    console.log('server is running at ${port}');
    
  })



    // app.get("/api/v1/users/:id", (req, res) => {
    //   const id = req.params.id;

    //    const result = users.find((user)=> user.id === id ? user : "cannot find user");
    //      res.json(result);
    // });


