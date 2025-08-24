import express from "express";
const app = express();
app.use(express.json());
let books = [
    { id: 1, title: "Book One", author: "Author A" },
    { id: 2, title: "Book Two", author: "Author B" },
];
//Route1->get all books
app.get("/books", (req, res) => {
    res.json(books);
});
//Route2->get book by id
app.get("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find((b) => b.id === id);
    if (!book) {
        return res.status(404).json({
            message: "Book Not Found"
        });
    }
    res.json(book);
});
//Route3-->add a new book
app.post("/books", (req, res) => {
    const newBook = req.body;
    books.push(newBook);
    res.status(201).json(newBook);
});
//Route4-->delete a book
app.delete("/delete/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Book not found" });
    }
    const deletedBook = books.splice(index, 1);
    res.json({
        message: "Book deleted sucessfully!!",
        deleted: deletedBook[0],
    });
});
//Route5-->update book
app.put("/book/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Book not found" });
    }
    books[index] = { ...books[index], ...req.body };
    res.json({
        message: "Book Updated sucessfully!!",
        update: books[index],
    });
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
//# sourceMappingURL=server.js.map