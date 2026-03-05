import { Component, OnInit } from '@angular/core';
import { ResCategoryObj } from '../../../shared/model/product/res-category-obj.model';
import { FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { response } from 'express';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-add',
  templateUrl: './product-add.component.html',
  styleUrls: ['./product-add.component.css']
})
export class ProductAddComponent implements OnInit {
  ListCategories: Array<ResCategoryObj> = new Array<ResCategoryObj>();
  FormProduct = this.fb.group(
    {
      ProductCode: ['', Validators.required],
      ProductName: ['', Validators.required],
      Price: [0, Validators.required],
      Stock: [0, Validators.required],
      SubCategory: [0, Validators.required],
      ProductId : [0]
    }
  )
  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllCategories, {}).subscribe(
      (response: any) => {
        this.ListCategories = response.ListCategoryObj;
        this.ListCategories = this.ListCategories.filter(x => x.IsParent);
      }
    )
  }

  AddProduct() {
    if (this.FormProduct.invalid) {
      this.FormProduct.markAllAsTouched();
      return;
    }

    const productData = {
      ProductId: this.FormProduct.value.ProductId,
      ProductCode: this.FormProduct.value.ProductCode,
      ProductName: this.FormProduct.value.ProductName,
      Price: this.FormProduct.value.Price,
      Stock: this.FormProduct.value.Stock,
      CategoryId: this.FormProduct.value.SubCategory,
    };

    this.http.post(URLConstant.AddProduct, productData).subscribe(
      (response: any) => {
        this.router.navigate(
          [NavigationConstant.PRODUCT_PAGING], {}
        );
      }
    )
  }

  BackToPaging() {
    this.router.navigate(
      [NavigationConstant.PRODUCT_PAGING], {}
    );
  }
}
