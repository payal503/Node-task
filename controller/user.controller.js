import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const signUp = async (req, res, next) => {
    console.log(req.body);
    let Name = req.body.Name;
    let Email = req.body.Email;
    let Password = req.body.Password;
    let Image = req.file.path;
    let salKey = await bcrypt.genSalt(10);
    let encryptedPassword = await bcrypt.hash(Password, salKey)
    let users = await User({
        Name: Name,
        Email: Email,
        Password: encryptedPassword,
        Image: Image
    });
    try {
        await users.save();
        return res.status(200).json({ msg: "SignUp Successfully.,.,", status: true, users })

    } catch (err) {
        console.log("Something went wrong", err)
        return res.status(500).json({ msg: "SignUp failed,.,", status: false });
    }
}

export const signIn = async (req, res, next) => {
    try {
        let type = false;
        let result = await User.findOne({ Email: req.body.Email });
        type = result ? true : false;
        let status = type ? bcrypt.compare(req.body.Password, result.Password) : false;
        if (status) {
            let Payload = { subject: req.body.Password };
            let Token = jwt.sign(Payload, "dhcgdjhc");
            return res.status(200).json({ msg: "SingIn Successfully.,.,", status: true, Token: Token, result })

        }
    } catch (err) {
        console.log("Something went wrong", err)
        return res.status(500).json({ msg: "SignUp failed,.,", status: false })
    }
}

export const deleteUser = async (req, res, next) => {
    console.log("jsfhj")
    try {
        let result = await User.findOneAndDelete({ _id: req.params.id });
        console.log(result, "dsjhj")
        return res.status(200).json({ msg: "User removed successfully,..,", status: true })
    } catch (err) {
        console.log("Something went wrong", err)
        return res.status(500).json({ msg: "User is not deleted, Something went wrong!", status: false });
    }
}

export const UpdateUser = async (req, res, next) => {
    try {
        let user = await User.findById({ _id: req.params.id });
        if (user) {
            user.Name = req.body.Name || user.Name;
            user.Email = req.body.Email || user.Email;
            user.Password = req.body.Password || user.Password;
            let updatedUser = user.save();
            return res.status(200).json({ msg: "Updated successfully.,.,.,", status: true, updatedUser });
        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ msg: "Something went wrong", status: false });
    }
}
