import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Course, CourseDocument } from './schemas/courses.schemas';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { User, UserDocument } from '../users/schemas/user.schemas';

@Injectable()
export class CoursesService {
  constructor(
    @InjectModel(Course.name) private courseModel: Model<CourseDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  // POST create course
  async create(createCourseDto: CreateCourseDto) {
    const newCourse = new this.courseModel(createCourseDto);
    return newCourse.save();
  }

  // GET all courses
  findAll() {
    return this.courseModel.find().populate('students');
  }

  // GET course by id
  async findOne(id: string) {
    const course = await this.courseModel.findById(id).populate('students');
    if (!course) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }
    return course;
  }

  // PATCH update course
  async update(id: string, updateCourseDto: UpdateCourseDto) {
    const course = await this.courseModel.findByIdAndUpdate(
      id,
      updateCourseDto,
      {
        new: true,
      },
    );
    if (!course) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }
    return course;
  }

  // DELETE course
  async remove(id: string) {
    const course = await this.courseModel.findByIdAndDelete(id);
    if (!course) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }
    return { message: `Course deleted successfully` };
  }

  // POST enroll user in course
  async enrollUser(courseId: string, userId: string) {
    const course = await this.courseModel.findById(courseId);
    if (!course) {
      throw new NotFoundException(`Course not found`);
    }

    const user = await this.userModel.findById(userId);
    if (!user) {
      throw new NotFoundException(`User not found`);
    }

    const userObjectId = new Types.ObjectId(userId);
    const courseObjectId = new Types.ObjectId(courseId);

    if (!course.students.includes(userObjectId)) {
      course.students.push(userObjectId);
      await course.save();
    }

    if (!user.courses.includes(courseObjectId)) {
      user.courses.push(courseObjectId);
      await user.save();
    }

    return { message: 'User enrolled successfully', course };
  }

  // DELETE unenroll user from course
  async unenrollUser(courseId: string, userId: string) {
    const course = await this.courseModel.findById(courseId);
    if (!course) {
      throw new NotFoundException(`Course not found`);
    }

    const user = await this.userModel.findById(userId);
    if (!user) {
      throw new NotFoundException(`User not found`);
    }

    course.students = course.students.filter((id) => id.toString() !== userId);
    await course.save();

    user.courses = user.courses.filter((id) => id.toString() !== courseId);
    await user.save();

    return { message: 'User unenrolled successfully', course };
  }
}
