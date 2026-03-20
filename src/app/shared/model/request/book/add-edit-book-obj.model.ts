export class ReqAddEditBookObj {
    BookId: number;
    BookTitle: string;
    BookAuthorName: string;
    BookPublisher: string;
    BookCategory: string;
    StockAvailable: number;
    IdNo: string;
    PublishDate: Date;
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