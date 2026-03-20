export class ReqEditBookObj {
  BookId: number;
  BookAuthorName: string;
  BookTitle: string;
  BookPublisher: string;
  BookCategory: string;
  StockAvailable: number;
  PublishDate: Date;

  constructor() {
    this.BookId = 0;
    this.BookAuthorName = "";
    this.BookTitle = "";
    this.BookPublisher = "";
    this.BookCategory = "";
    this.StockAvailable = 0;
    this.PublishDate = new Date();
  }
}
