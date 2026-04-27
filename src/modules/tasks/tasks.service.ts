import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose'
import { InjectModel } from '@nestjs/mongoose'
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task, TaskDocument } from './schemas/task.schema'

import { UserService } from '../user/user.service'

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
    private userService: UserService,
  ) {}
  async create(createTaskDto: CreateTaskDto) : Promise<Task> {
    const userResult = await this.userService.findOne(createTaskDto.ownerId);

    if (!userResult) {
      throw new NotFoundException('user not found')
    }

    const result = new this.taskModel(createTaskDto);
    return result.save();
  }

  async findAll() : Promise<Task[]> {
    return this.taskModel.find().exec();
  }

  async findByOwner(ownerId: string) : Promise<Task[]> {
    return this.taskModel.find({ ownerId }).populate('ownerId', 'username').exec();
  }

  async findByTitle(text: string) : Promise<Task[] | null> {
    return this.taskModel.find({
      title: {
        $regex: text,
        $options: 'i' // case insensitive
      }
    }).exec();
  }

  async findOne(id: string) : Promise<Task | null> {
    
    return this.taskModel.findById(id).lean();
  }

  async update(id: string, updateTaskDto: UpdateTaskDto) : Promise<Task | null> {
    const result = await this.taskModel.findByIdAndUpdate(id, updateTaskDto, { returnDocument: 'after' }).exec();
    return result;
  }

  async remove(id: string) {
    const result = await this.taskModel.findByIdAndDelete(id)
    if (!result) {
        throw new NotFoundException('id not found');
    }
    return { message: 'Deleted!' };
  }
}
