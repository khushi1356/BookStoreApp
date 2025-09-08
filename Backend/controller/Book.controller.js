import Book from "../models/Book.model.js";


export const getBooks = async (req, res) => {
    try {  
        const books = await Book.find();
        res.status(200).json(books);
     }catch (error) {
  console.log("Error fetching books:", error);
  res.status(500).json(error );

}
}


// export const getBook = async (req, res) => {
//   try {
//     const { title, price, category, image, description } = req.body;
//     const newBook = new Book({ title, price, category, image, description });
//     await newBook.save();
//     res.status(201).json(newBook);
//   } catch (error) {
//     res.status(500).json({ message: "Error creating book", error });
//   } finally {
//     console.log("createBook function executed");
//   }  }