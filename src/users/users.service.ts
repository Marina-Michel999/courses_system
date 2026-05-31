import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schemas';
import { CreateUserDto } from './dto/create-users.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  // GET all users
  getAllUsers() {
    return this.userModel.find().populate('courses');
  }

  // GET user by id
  async getUserById(id: string) {
    const user = await this.userModel.findById(id).populate('courses');
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  // POST add user
  async createUser(user: CreateUserDto) {
    const existingUser = await this.userModel.findOne({ email: user.email });
    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(user.password, 10);

    const newUser = new this.userModel({
      ...user,
      password: hashedPassword,
    });

    return newUser.save();
  }

  // PATCH update user
  async updateUser(id: string, updateUserDto: UpdateUserDto) {
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    const user = await this.userModel.findByIdAndUpdate(id, updateUserDto, {
      new: true,
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return user;
  }

  // DELETE user
  async deleteUser(id: string) {
    const user = await this.userModel.findByIdAndDelete(id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return { message: `User deleted successfully` };
  }

  // Upload image
  uploadImage(file: Express.Multer.File) {
    return {
      message: 'Image uploaded successfully',
      fileName: file.filename,
      path: file.path,
    };
  }

  // Find by email (for auth)
  async findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }
}
