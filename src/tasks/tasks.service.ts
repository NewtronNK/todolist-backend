import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose'
import { InjectModel } from '@nestjs/mongoose'
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task, TaskDocument } from './schemas/task.schema'
// import { error } from 'console';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
  ) {}
  async create(createTaskDto: CreateTaskDto) : Promise<Task> {
    const result = new this.taskModel(createTaskDto);
    return result.save();
  }

  async findAll() : Promise<Task[]> {
    return this.taskModel.find().exec();
  }

  async findOne(id: string) : Promise<Task | null> {
    return this.taskModel.findById(id).lean();
  }

  async update(id: string, updateTaskDto: UpdateTaskDto) : Promise<Task | null> {
    const result = this.taskModel.findByIdAndUpdate(id, updateTaskDto, { returnDocument: 'after' })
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
