export class ProductForPagingObj {
  CategoryID: number;
  CategoryName: string;
  IsParent: boolean;
  ParentId: number;
  Price: number;
  ProductCode: string;
  ProductId: number;
  ProductName: string;
  ParentCategoryName: string;
  Stock: number;

  constructor() {
    this.CategoryID = 0;
    this.CategoryName = "";
    this.IsParent = false;
    this.ParentId = 0;
    this.Price = 0;
    this.ProductCode = "";
    this.ProductId = 0;
    this.ProductName = "";
    this.ParentCategoryName = "";
    this.Stock = 0;
  }
}
