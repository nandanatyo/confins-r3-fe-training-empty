export class ReqAddEditBookObj {
  BookId: number;
  BookTitle: string;
  BookAuthorName: string;
  BookPublisher: string;
  BookCategory: string;
  StockAvailable: number;
  PublishDate: Date; // Atau Date, sesuaikan dengan tipe data yang diterima backend kamu

  constructor() {
    this.BookId = 0;
    this.BookTitle = "";
    this.BookAuthorName = "";
    this.BookPublisher = "";
    this.BookCategory = "";
    this.StockAvailable = 0;
    this.PublishDate = new Date();
  }
}
