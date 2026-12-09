import mongoose from "mongoose";
import type { Model } from "mongoose";

export interface IMessage {
  name: string;
  email?: string;
  message: string;
  contactno: string;
  viewed?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const messageSchema = new mongoose.Schema<IMessage>(
  {
    name: { type: String, required: true },
    email: { type: String },
    message: { type: String, required: true },
    contactno: { type: String, required: true },
    viewed: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const Message: Model<IMessage> =
  (mongoose.models.Message as Model<IMessage>) ||
  mongoose.model<IMessage>("Message", messageSchema);

export default Message;
