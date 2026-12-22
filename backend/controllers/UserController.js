import { Users } from "../models/User.js";
import { PendingUsers } from "../models/PendingUser.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from "node:crypto";
import sendMail from "../middleware/Mail.js";

// New user Registration
export const register = async (req,res) => {
    try {
        const {username, email, password} = req.body;

        // validation for required fields
        if (
            typeof username !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !username.trim() ||
            !email.trim()
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }
        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Invalid email address"
            });
        }

        if (
            password.length < 8 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                message: "Password must be at least 8 characters and at most 72 bytes"
            });
        }

        let existingUser  = await Users.findOne({ email: normalizedEmail });

        // Code to check email add already exits
        if (existingUser ){
            res.status(400).json({
                message: "User Email already exists"
            })
        }

        const pending = await PendingUsers.findOne({
            email: normalizedEmail
        });

        if (
            pending &&
            Date.now() - pending.updatedAt.getTime() < 60000
        ) {
            return res.status(429).json({
                message: "Please wait before requesting another OTP"
            });
        }

        // Code to Convert Raw Pass to Hased pass
        const hashedPassword = await bcrypt.hash(password,5)

        // Generate OTP
        const otp = crypto.randomInt(100000, 1000000).toString();

        // Hash OTP
        const hashedOtp = await bcrypt.hash(otp, 10);

        const pendingUser = await PendingUsers.findOneAndUpdate(
            { email: normalizedEmail },
            {
                username: username.trim(),
                email: normalizedEmail,
                password: hashedPassword,
                otp: hashedOtp,
                attempts: 0,
                expiresAt: new Date(Date.now() + 5 * 60 * 1000)
            },
            {
                upsert: true,
                new: true,
                runValidators: true
            }
        );

        // create signed activation Token
        const activationToken = jwt.sign({_id: pendingUser._id},process.env.ACTIVATE_KEY,{
            expiresIn:'5m'
        })

        // send email to user
        const message = `Your verification OTP is ${otp}. Valid for 5 minutes.`
        await sendMail(normalizedEmail, "OTP Verification from Resume Builder", message)

        return res.status(200).json({
            message:"OTP Sent Your Mail",
            activationToken,
        })
    } catch (error) {
        console.error("Registration error:", error.message);
        return res.status(500).json({
            message: "Registration failed"
        });
    }
}

// Otp Verification
export const verifyOtp = async (req,res) => {
    try{
        const {otp, activationToken} = req.body;

        if (
            !activationToken ||
            !/^\d{6}$/.test(String(otp))
        ) {
            return res.status(400).json({
                message: "Valid OTP and activation token are required"
            });
        }

        const decoded = jwt.verify(activationToken,process.env.ACTIVATE_KEY);

        const pendingUser = await PendingUsers.findOneAndUpdate(
            {
                _id: decoded._id,
                expiresAt: { $gt: new Date() },
                attempts: { $lt: 5 }
            },
            {
                $inc: { attempts: 1 }
            },
            { new: true }
        );

        if (!pendingUser) {
            return res.status(400).json({
                message: "OTP expired or attempt limit reached"
            });
        }

        const isOtpValid = await bcrypt.compare(
            String(otp),
            pendingUser.otp
        );

        if (!isOtpValid) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        const user = await Users.create({
            username: pendingUser.username,
            email: pendingUser.email,
            password: pendingUser.password
        });

        await PendingUsers.findByIdAndDelete(pendingUser._id);

        const token = jwt.sign(
            { _id: user._id },
            process.env.JWT_KEY,
            { expiresIn: "1d" }
        );

        const { password, ...userDetails } = user.toObject();

        return res.status(200).json({
            message: "Registration successful",
            token,
            userDetails
        });

    } catch (error) {
        if (
            error.name === "TokenExpiredError" ||
            error.name === "JsonWebTokenError"
        ) {
            return res.status(400).json({
                message: "Invalid or expired activation token"
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        console.error("OTP verification error:", error.message);

        return res.status(500).json({
            message: "OTP verification failed"
        });
    }
}

// Login User
export const login = async (req,res) => {
    try {
        const {email, password} = req.body;

        // Validate fields
        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }



        // Chek exists useremail 
        const user = await Users.findOne({email: email.trim().toLowerCase()});

        if(!user) {
            return res.status(400).json({
                message:'Your already have account'
            })
        }

        // Check Password
        const matchPassword = await bcrypt.compare(password, user.password)
        if(!matchPassword){
            return res.status(400).json({
                message:"Your password is wrong"
            })
        }
        // Generate Signed Token
        const token = jwt.sign({_id:user._id},process.env.JWT_KEY,{expiresIn:'1d'})
        
        const {password: userPassword, ...userDetails} = user.toObject()

        return res.status(200).json({
            message:'You Logined' + user.username,
            token,
            userDetails,
        })
    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
            message: "Login failed"
        });
    }
}

// get Current User

export const getCurrentUser = async (req,res) => {
    try{

        const user = await Users.findById(req.user._id).select('-password');

        if(!user){
            return res.status(404).json({
                message: "User not found"
            });
        };

        return res.status(200).json({
            message: "Current user retrieved successfully",
            user
        });

    } catch (error) {
        console.error("Get current user error:", error.message);
        return res.status(500).json({
            message: "Failed to retrieve current user"
        });
    }
}