import { Request, Response } from "express";
import Book from "../models/book.model";
import { catchAsync } from "../utils/catchAsync";

export const createBook = catchAsync(async (req: Request, res: Response) => {
  const book = await Book.create(req.body);
  res.status(201).json({
    success: true,
    message: "Book created successfully",
    data: book,
  });
});

export const getAllBooks = catchAsync(async (req: Request, res: Response) => {
  let { filter, sortBy = "createdAt", sort = "asc", limit = "10" } = req.query;

  const query: any = {};
  if (filter) query.genre = filter;

  const books = await Book.find(query)
    .sort({ [sortBy as string]: sort === "asc" ? 1 : -1 })
    .limit(parseInt(limit as string));

  res.status(200).json({
    success: true,
    message: "Books retrieved successfully",
    data: books,
  });
});

export const getBookById = catchAsync(async (req: Request, res: Response) => {
  const book = await Book.findById(req.params.bookId);
  if (!book) throw { statusCode: 404, message: "Book not found" };

  res.status(200).json({
    success: true,
    message: "Book retrieved successfully",
    data: book,
  });
});

export const updateBook = catchAsync(async (req: Request, res: Response) => {
  const book = await Book.findByIdAndUpdate(req.params.bookId, req.body, {
    new: true,
    runValidators: true,
  });
  if (!book) throw { statusCode: 404, message: "Book not found" };

  res.status(200).json({
    success: true,
    message: "Book updated successfully",
    data: book,
  });
});

// Delete Book
export const deleteBook = catchAsync(async (req: Request, res: Response) => {
  const book = await Book.findByIdAndDelete(req.params.bookId);
  if (!book) throw { statusCode: 404, message: "Book not found" };

  res.status(200).json({
    success: true,
    message: "Book deleted successfully",
    data: null,
  });
});
