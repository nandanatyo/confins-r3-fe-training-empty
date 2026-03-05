export class ResCategoryObj{
    CategoryId: number;
    CategoryName: string;
    IsParent: boolean;
    ParentId: number;
     constructor(categoryId: number, categoryName: string, isParent: boolean, parentId: number) {
        this.CategoryId = categoryId;
        this.CategoryName = categoryName;
        this.IsParent = isParent;
        this.ParentId = parentId;
    }
}