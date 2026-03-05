import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit {
      ProductId : number=0;
      ProductCode : string='';
      ProductName : string='';
      Price : number=0;
      Stock : number=0;
      CategoryId : number=0;
      CategoryName : string='';
      ParentId : number=0;
      ParentCategoryName : string='';
  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params: any) => {
      this.ProductId = params.id;
    });
  }

  getProductDetail(): void{
    this.http.post(URLConstant.GetProductByProductCode, {Code: this.ProductCode}).subscribe(
      (response: any) => {
        this.ProductId = response.ProductId;
        this.ProductCode = response.ProductCode;
        this.ProductName = response.ProductName;
        this.Price = response.Price;
        this.Stock = response.Stock;
        this.CategoryId = response.CategoryId;
        this.CategoryName = response.CategoryName;
        this.ParentId = response.ParentId;
        
        if(this.ParentId){
          this.getParentCategory();
        }
      }
    )
      
  }

    getParentCategory(): void{
        this.http.post(URLConstant.GetCategoryByCategoryId, {
          Id: this.ParentId}).subscribe(
            (response: any) => {
              this.ParentCategoryName = response.CategoryName
            }
          )
    }

    BackToPaging(){
      this.router.navigate([NavigationConstant.PRODUCT_PAGING], {});
    }

}
