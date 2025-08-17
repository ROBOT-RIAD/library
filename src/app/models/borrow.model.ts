import { Model, model, Schema, Types } from "mongoose";
import { IBorrow } from "../interfaces/books.interface";

const BorrowSchema = new Schema<IBorrow>(
  {
    book: {
      type : Schema.Types.ObjectId,
      ref: "Book",
      required: [true, "Book reference is required"],
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity must be at least 1"],
    },
    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
      validate: {
        validator: function (value: Date) {
          return value > new Date();
        },
        message: "Due date must be a future date",
      },
    },
  },
  {
    timestamps: true,
    versionKey:false,
  }
);

const Borrow = model<IBorrow>("Borrow", BorrowSchema);

export default Borrow;
