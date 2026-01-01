import { Router } from 'express';
import { getUser, getUsers } from '../controllers/user.controller.js';
import authorize from '../middlewares/auth.middleware.js';
const userRouter = Router();
//GET /users -> gets all users
// GET /users/:id -> gets user by id (id is a dynamic parameter)

userRouter.get('/', getUsers);

userRouter.get('/:id', authorize, getUser);

userRouter.put('/:id', (req, res) => res.send({title: 'UPDATE a user'}));

userRouter.post('/', (req, res) => res.send({title : 'CREATE new user'}));

userRouter.delete('/:id', (req, res) => res.send({title: 'DELETE a user'}));

export default userRouter;