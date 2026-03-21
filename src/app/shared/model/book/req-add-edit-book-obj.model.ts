export class ReqAddEditBookObj {
  BookId: number;
  BookTitle: string;
  PublishDate: Date;
  BookAuthorName: string;
  BookPublisher: string;
  BookCategory: string;
  StockAvailable: number;
  

  constructor() {
    this.BookId = 0;
    this.BookTitle = "";
    this.PublishDate = new Date();
    this.BookAuthorName = "";
    this.BookCategory = "";
    this.BookPublisher = "";
    this.StockAvailable = 0;
  }
}
