export class ProductForPagingObj {
    ProductId: number;
    ProductCode: string;
    ProductName: string;
    Stock: number;
    Price: number;
    CategoryId: number;
    ParentCategory: string;
    ChildCategory: string;
    CategoryName: string;
    IsParent: boolean;
    ParentId: number;

    constructor() {
        this.ProductId = 0;
        this.ProductCode = "";
        this.ProductName = "";
        this.Stock = 0;
        this.Price = 0;
        this.CategoryId = 0;
        this.ParentCategory = "";
        this.ChildCategory = "";
        this.CategoryName = "";
        this.IsParent = false;
        this.ParentId = 0;
    }
}
