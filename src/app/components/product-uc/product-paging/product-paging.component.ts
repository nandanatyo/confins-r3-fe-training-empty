import { Component, OnInit } from '@angular/core';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';
import {Router} from '@angular/router';


@Component({
  selector: 'app-product-paging',
  templateUrl: './product-paging.component.html',
  styleUrls: ['./product-paging.component.css']
})
export class ProductPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {    
    this.inputPagingObj._url="./assets/ucpaging/product/searchProduct.json";
    this.inputPagingObj.pagingJson="./assets/ucpaging/product/searchProduct.json";
  }
  Add (){

  }

}
