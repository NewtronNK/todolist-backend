
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TaskDocument = Task & Document ;

@Schema({
  toJSON: {
    virtuals: true,   // ให้สร้าง id จำลองออกมาจาก _id
    transform: (doc, ret) => {
      delete (ret as any)._id; // (เลือกใส่) ถ้าอยากให้ลบ _id ออกไปเลย ให้เหลือแค่ id
      delete (ret as any).__v;
    }
  }
})
export class Task {
    @Prop({ required: true })
    title: string;

    @Prop()
    description: string;

    @Prop({ required: true })
    status: string;

    @Prop()
    statusType: string;

    @Prop({ required: true })
    dueDate: Date;

    @Prop()
    isDeleted: boolean;

    @Prop()
    isEdited: boolean;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
