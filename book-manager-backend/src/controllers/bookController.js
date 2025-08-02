import Book from "../models/Book.js";

export const getBooks = async (req, res) => {
  const { tag, status } = req.query;
  const filter = { user: req.user._id };
  if (tag) filter.tags = tag;
  if (status) filter.status = status;

  const books = await Book.find(filter);
  res.json(books);
};

export const addBook = async (req, res) => {
  const newBook = await Book.create({ ...req.body, user: req.user._id });
  res.status(201).json(newBook);
};

export const updateBook = async (req, res) => {
  const book = await Book.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );
  res.json(book);
};

export const deleteBook = async (req, res) => {
  await Book.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json({ message: "Book deleted" });
};
