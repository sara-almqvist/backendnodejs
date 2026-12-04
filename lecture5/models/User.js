import mongoose from 'mongoose';
import { ROLES } from '../rbac/roles.js';

const userSchema = new mongoose.Schema({
  name: { type: String, required: false },
  email: { type: String, required: false, unique: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ROLES, default: 'user' },
}); //Ändrat schemat för lektion 6

export const User = mongoose.model('User', userSchema);
