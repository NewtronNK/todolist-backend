import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcrypt'

export type UserDocument = User & Document;

@Schema()
export class User {
    // @Prop({ type: String, default: () => uuidv4() })
    // _id: string;

    @Prop({ required: true, unique: true })
    username: string

    @Prop({ required: true })
    name: string;

    @Prop()
    password: string;

    @Prop()
    isAdmin: boolean;

    @Prop()
    isDeleted: boolean;

    @Prop()
    googleId: string;

    @Prop()
    email: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.pre('save', async function () {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
});