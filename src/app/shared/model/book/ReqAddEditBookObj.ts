export class ReqAddEditBookObj {
  requestDateTime: Date = new Date();
  rowVersion: string = '';
  book_id: number = 0;
  book_title: string = '';
  book_author_name: string = '';
  book_publisher: string = '';
  book_category: string = '';
  stock_available: number = 0;
  publish_date: Date = new Date();
}