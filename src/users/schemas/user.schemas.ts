import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type UserDocument = User & Document;

@Schema()
export class User {
  @Prop({ required: true })
  firstName!: string;

  @Prop({ required: true })
  lastName!: string;

  @Prop({ required: true })
  age!: number;

  @Prop({ required: true })
  password!: string;

  @Prop({ required: true, unique: true })
  email!: string;

  @Prop({ default: '' })
  profileImage!: string;

  @Prop({ default: 'User', enum: ['User', 'Admin', 'SuperAdmin'] })
  role!: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Course' }], default: [] })
  courses!: Types.ObjectId[];
}

export const UserSchema = SchemaFactory.createForClass(User);
