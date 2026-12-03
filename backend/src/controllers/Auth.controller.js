import { genToken } from "../configs/Token.js";
import User from "../modules/User.model.js";

export const googleAuth = async (req, res) => {
    try {
        const { name, email } = req.body;
        let user = await User.findOne({ email })

        if (!user) {
            user = await User.create({
                name, email
            })
        }

        //  Authenticate
        let token = await genToken(user._id)
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Strict",
            maxAge: 7 * 24 * 60 * 60
        })

    } catch (error) {
        return res.status(500).json({ message: `googleAuth error : ${error}` })
    }
}

export const Logout = async (req, res) => {
    try {
        await res.clearCookie("token", {
            httpOnly: true,
            secure: false,
            sameSite: "strict"
        })
        return res.status(200).json({ message: "Logout Successfully" })
    } catch (error) {
        return res.status(500).json({ message: `Failed to logout : ${error}` })
    }
}