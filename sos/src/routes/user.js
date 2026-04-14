import express from 'express';
import{
    getAllUser,
    singleUser,
    createUser,
    updateUser,
    deleteUser} from "../controller/user.js";
import protect from '../middleware/auth.js';

    const router = express.Router();
    router.get("/api/getAllUser",protect, getAllUser);
    router.get("/api/singleUser/:id",protect, singleUser);
    router.post("/api/createUser", createUser);
    router.put("/api/updateUser/:id", protect, updateUser);
    router.delete("/api/deleteUser/:id", protect, deleteUser);










export default router;    