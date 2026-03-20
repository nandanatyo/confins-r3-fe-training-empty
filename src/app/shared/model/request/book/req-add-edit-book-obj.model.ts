export class ReqAddEditBookObj {
  BookId: number | null;
  BookTitle: string;
  BookAuthor: string;
  BookPublisher: string;
  BookCategory: string;
  StockAvailable: number;
  PublishDate: Date;

  constructor() {
    this.BookId = null;
    this.BookTitle = "";
    this.BookAuthor = "";
    this.BookPublisher = "";
    this.BookCategory = "";
    this.StockAvailable = 0;
    this.PublishDate = new Date();
  }
}
