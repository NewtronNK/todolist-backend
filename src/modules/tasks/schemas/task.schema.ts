
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TaskDocument = Task & Document;

@Schema()
export class Task {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  ownerId: Types.ObjectId; // FK → User._id (one User can own many Tasks)

  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  status: string;

  @Prop({ required: true })
  statusType: string;

  @Prop({ required: true })
  dueDate: Date;

  @Prop()
  isDeleted: boolean;

  @Prop()
  isEdited: boolean;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
