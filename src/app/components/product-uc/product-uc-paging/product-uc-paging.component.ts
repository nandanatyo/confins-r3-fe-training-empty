import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';

@Component({
  selector: 'app-product-uc-paging',
  templateUrl: './product-uc-paging.component.html',
  styleUrls: ['./product-uc-paging.component.css']
})
export class ProductUcPagingComponent implements OnInit {

  inputPagingObj: UcPagingObj = new UcPagingObj();
  
    constructor(private router: Router) { }
  
    ngOnInit(): void {
      this.inputPagingObj._url = "./assets/ucpaging/product/searchProduct.json";
      this.inputPagingObj.pagingJson = "./assets/ucpaging/product/searchProduct.json";
    }
  
    Add(){
  
    }

}
