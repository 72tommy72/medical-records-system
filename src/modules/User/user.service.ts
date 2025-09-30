import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User, UserDocument } from "./schemas/User.schema";
import { UpdateUserDto, UpdateUserPasswordDto } from "./validation/user.dto";

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private readonly _UserModel: Model<UserDocument>
  ) { }
  async findAll() {
    const user = await this._UserModel.find();
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
  async findOne(id: string) {
    const user = await this._UserModel.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
  async update(id: string, body: UpdateUserDto) {
    const user = await this._UserModel.findByIdAndUpdate(id, body, {
      new: true,
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
  async updatePassword(id: string, body: UpdateUserPasswordDto) {
    const user = await this._UserModel.findByIdAndUpdate(id, body, {
      new: true,
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async remove(id: string) {
    const user = await this._UserModel.findByIdAndDelete(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
} 