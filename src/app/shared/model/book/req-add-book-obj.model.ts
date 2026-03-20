export class ReqAddBookObj {
  BookAuthorName: string;
  BookTitle: string;
  BookPublisher: string;
  BookCategory: string;
  StockAvailable: number;
  PublishDate: Date;

  constructor() {
    this.BookAuthorName = "";
    this.BookTitle = "";
    this.BookPublisher = "";
    this.BookCategory = "";
    this.StockAvailable = 0;
    this.PublishDate = new Date();
  }
}
