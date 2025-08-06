import jwt from 'jsonwebtoken';
import type { Response } from 'express';

export const generateTokenAndSetCookie = (res: Response, userId: string) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  const token = jwt.sign({ id: userId }, secret, {
    expiresIn: '7d', // Token valid for 7 days
  });

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
  });

  return res.status(200).json({ success: true, message: 'Token generated and cookie set' });
};
