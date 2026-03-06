export class ProductForPagingObj {
  CategoryId: number;
  CategoryName: string;
  IsParent: boolean;
  ParentId: number;
  ProductId: number;
  ProductCode: string;
  ProductName: string;
  Price: number;
  Stock: number;
  ParentCategoryName: string;

  constructor() {
    this.CategoryId = 0;
    this.CategoryName = "";
    this.IsParent = false;
    this.ParentId = 0;
    this.ProductId = 0;
    this.ProductCode = "";
    this.ProductName = "";
    this.Price = 0;
    this.Stock = 0;
    this.ParentCategoryName = "";
  }
}
