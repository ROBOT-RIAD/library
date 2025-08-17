import { Request, Response } from "express";
import Borrow from "../models/borrow.model";
import Book from "../models/book.model";
import { catchAsync } from "../utils/catchAsync";

export const borrowBook = catchAsync(async (req: Request, res: Response) => {
  const { book: bookId, quantity, dueDate } = req.body;

  const book = await Book.findById(bookId);
  if (!book) throw { statusCode: 404, message: "Book not found" };

  if (book.copies < quantity)
    throw { statusCode: 400, message: "Not enough copies available" };

  book.copies -= quantity;
  if (book.copies === 0) book.available = false;
  await book.save();

  const borrow = await Borrow.create({ book: bookId, quantity, dueDate });

  res.status(201).json({
    success: true,
    message: "Book borrowed successfully",
    data: borrow,
  });
});

export const borrowedSummary = catchAsync(
  async (req: Request, res: Response) => {
    const summary = await Borrow.aggregate([
      {
        $group: {
          _id: "$book",
          totalQuantity: { $sum: "$quantity" },
        },
      },
      {
        $lookup: {
          from: "books",
          localField: "_id",
          foreignField: "_id",
          as: "book",
        },
      },
      { $unwind: "$book" },
      {
        $project: {
          _id: 0,
          totalQuantity: 1,
          book: { title: "$book.title", isbn: "$book.isbn" },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      message: "Borrowed books summary retrieved successfully",
      data: summary,
    });
  }
);
