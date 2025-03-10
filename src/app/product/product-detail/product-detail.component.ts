import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ResCategoryObj } from 'app/shared/model/product/res-category-obj.model';
import { response } from 'express';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  @Input() EditByCode: string = "";
  @Output() ToPaging = new EventEmitter<boolean>();

  ListCategories: Array<ResCategoryObj> = new Array<ResCategoryObj>();

  FormProduct = this.fb.group({
    ProductCode : ['', Validators.required],
    ProductName: ['', Validators.required],
    Price : [0, Validators.required],
    Stock : [0, Validators.required],
    SubCategory: ['', Validators.required],
    ProductId: [0]
  })

  constructor(private fb : FormBuilder, private http: HttpClient) { }

  ngOnInit() {
    this.http.post(URLConstant.GetAllCategories, {}).subscribe(
      (response: any) => {
        this.ListCategories = response.ListCategoryByCategoryIdObj;
        this.ListCategories = this.ListCategories.filter(x => !x.IsParent)
      })

    if (this.EditByCode != "")
    {
      this.http.post(URLConstant.GetProductByProductCode, {Code: this.EditByCode}).subscribe(
        (response: any) =>
        {
          this.FormProduct.patchValue({
            ProductId: response.ProductId,
            ProductCode: response.ProductCode,
            ProductName: response.ProductName,
            Price: response.Price,
            Stock: response.Stock,
            SubCategory: response.CategoryId
          })
        })
    }
  }

  AddProduct()
  {
    if (this.FormProduct.invalid)
    {
      this.FormProduct.markAllAsTouched();
      return;
    }
  }

  BackToPaging()
  {
    this.ToPaging.emit(true);
  }
}
