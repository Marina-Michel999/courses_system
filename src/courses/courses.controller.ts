import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
  UseInterceptors,
  UseGuards,
} from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { ResponseInterceptor } from 'src/interceptors/response/response.interceptor';
import { RoleGuard } from 'src/guard/role/role.guard';
import { AuthGuard } from 'src/guard/auth/auth.guard';
import { Roles } from 'src/decorators/roles/roles.decorator';
import { CurrentUser } from 'src/decorators/current-user/current-user.decorator';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  // GET /courses — Admin only
  @UseInterceptors(ResponseInterceptor)
  @Get()
  @Roles('Admin', 'SuperAdmin')
  @UseGuards(AuthGuard, RoleGuard)
  findAll(@CurrentUser() user: any) {
    return this.coursesService.findAll();
  }

  // GET /courses/:id — anyone
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.coursesService.findOne(id);
  }

  // POST /courses — Admin only
  @Post()
  @Roles('Admin', 'SuperAdmin')
  @UseGuards(AuthGuard, RoleGuard)
  create(@Body() body: CreateCourseDto) {
    return this.coursesService.create(body);
  }

  // PATCH /courses/:id — Admin only
  @Patch(':id')
  @Roles('Admin', 'SuperAdmin')
  @UseGuards(AuthGuard, RoleGuard)
  update(@Param('id') id: string, @Body() body: UpdateCourseDto) {
    return this.coursesService.update(id, body);
  }

  // DELETE /courses/:id — Admin only
  @Delete(':id')
  @Roles('Admin', 'SuperAdmin')
  @UseGuards(AuthGuard, RoleGuard)
  remove(@Param('id') id: string) {
    return this.coursesService.remove(id);
  }

  // POST /courses/:courseId/enroll/:userId — any logged in user
  @Post(':courseId/enroll/:userId')
  @UseGuards(AuthGuard)
  enrollUser(
    @Param('courseId') courseId: string,
    @Param('userId') userId: string,
  ) {
    return this.coursesService.enrollUser(courseId, userId);
  }

  // DELETE /courses/:courseId/unenroll/:userId — any logged in user
  @Delete(':courseId/unenroll/:userId')
  @UseGuards(AuthGuard)
  unenrollUser(
    @Param('courseId') courseId: string,
    @Param('userId') userId: string,
  ) {
    return this.coursesService.unenrollUser(courseId, userId);
  }
}