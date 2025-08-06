import type { Request, Response } from 'express';
import { User } from '../models/usermodel.js';
import bcrypt from 'bcryptjs';
import { generateTokenAndSetCookie } from '../utils/generateTokenAndSetCookie.js';

export const signup = async (req : Request, res : Response) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
     throw new Error('All fields are required');
    }

    const userAlreadyExists = await User.findOne({ email });
    if (userAlreadyExists) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = Math.floor(100000 + Math.random() * 900000).toString(); // Generate a 6-digit verification code
    const newUser = new User({ name, email, password: hashedPassword, verificationToken, verificationTokenExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) }); // Token valid for 24 hours
    await newUser.save();

    //jwt token generation can be added here if needed
    generateTokenAndSetCookie(res, newUser._id.toString());
    res.status(201).json({ success: true, message: 'User registered successfully', user: { id: newUser._id, name: newUser.name, email: newUser.email } });

}catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const login = (req : Request , res : Response) => {
  res.send('Login endpoint');
};

export const logout = (req : Request, res : Response) => {
  res.send('Logout endpoint');
};

