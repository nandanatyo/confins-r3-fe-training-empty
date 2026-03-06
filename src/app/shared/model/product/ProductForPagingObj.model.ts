export class ProductForPagingObj {
    CategoryId: number;
    CategoryName: string;
    IsParent: boolean;
    ParentId: number;
    ProductId: number;
    ProductName: string;
    ProductCode: string;
    ParentCategoryName: string;
    Price: number;
    Stock: number;
    constructor(categoryId: number, categoryName: string, isParent: boolean, parentId: number, productId: number, productName: string, productCode: string, parentCategoryName: string, price: number, stock: number) {
        this.CategoryId = categoryId;
        this.CategoryName = categoryName;
        this.IsParent = isParent;
        this.ParentId = parentId;
        this.ProductId = productId;
        this.ProductName = productName;
        this.ProductCode = productCode;
        this.ParentCategoryName = parentCategoryName;
        this.Price = price;
        this.Stock = stock;
    }
}