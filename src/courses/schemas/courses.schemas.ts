import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CourseDocument = Course & Document;

@Schema()
export class Course {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true, min: 0, max: 100 })
  grade!: number;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }], default: [] })
  students!: Types.ObjectId[];
}

export const CourseSchema = SchemaFactory.createForClass(Course);
