import express from "express";
import { deleteUser, signIn, signUp, UpdateUser } from "../controller/user.controller.js";
import { varifyToken } from "../middleware/varifyToken.js";
import multer from "multer";

let upload = multer({dest:"public/Img"});
const router = express.Router();

router.post("/signUp",upload.single("Image"),signUp);
router.post("/signIn",signIn);
router.delete("/deleteUser/:id",varifyToken,deleteUser);
router.put("/modify/:id",varifyToken,UpdateUser)


export default router;