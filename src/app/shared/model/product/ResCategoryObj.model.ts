export class ResCategoryObj {
    CategoryId!: number;
    CategoryName!: string;
    IsParent!: boolean;
    ParentId!: number;

    constructor(){
        this.CategoryId = 0;
        this.CategoryName = '';
        this.IsParent = false;
        this.ParentId = 0;
    }
}