export class ProductForPagingObj{
    ProductId: number;
    ProductCode: string;
    ProductName: string;
    Price: number;
    Stock: number;
    CategoryId : number;
    CategoryName: string;
    IsParent: boolean;
    ParentId: number;
    ParentCategoryName: string;

    constructor(){
        this.ProductId=0;
        this.ProductCode="";
        this.Price=0;
        this.Stock=0;
        this.CategoryId=0;
        this.CategoryName="";
        this.IsParent=true;
        this.ParentId=0;
        this.ParentCategoryName="";
    }
}