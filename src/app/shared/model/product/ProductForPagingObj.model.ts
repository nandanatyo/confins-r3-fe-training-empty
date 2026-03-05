export class ProductForPagingObj {
  CategoryId: number;
  CategoryName: string;
  IsParent: boolean;
  ParentId: number;
  price: number;
  ProductCode: string;
  ProductId: number;
  ProductName: string;
  ParentCategoryName: string;
  stock: number;

  constructor() {
    this.CategoryId = 0;
    this.CategoryName = '';
    this.IsParent = false;
    this.ParentId = 0;
    this.price = 0;
    this.ProductCode = '';
    this.ProductId = 0;
    this.ProductName = '';
    this.ParentCategoryName = '';
    this.stock = 0;
  }
}
