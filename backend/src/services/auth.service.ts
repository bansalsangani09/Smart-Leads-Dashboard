import bcrypt from 'bcrypt';
import User from '../models/User';
import { generateToken } from '../utils/generateToken';
import { IUser } from '../interfaces/user.interface';

export class AuthService {
  static async register(userData: Partial<IUser>) {
    const { name, email, password, role } = userData;

    const userExists = await User.findOne({ email });
    if (userExists) {
      throw new Error('User already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password!, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'Sales User',
    });

    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id.toString()),
    };
  }

  static async login(credentials: Partial<IUser>) {
    const { email, password } = credentials;

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password!, user.password!))) {
      throw new Error('Invalid email or password');
    }

    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id.toString()),
    };
  }

  static async getUserProfile(id: string) {
    const user = await User.findById(id).select('-password');
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }
}
