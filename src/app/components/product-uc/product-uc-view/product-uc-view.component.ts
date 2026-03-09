import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model'; 
import { UcViewGenericObj } from 'app/shared/model/uc-view-generic-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-product-uc-view',
  templateUrl: './product-uc-view.component.html',
  styleUrls: ['./product-uc-view.component.css']
})
export class ProductUcViewComponent implements OnInit {
  ucViewObj : UcViewGenericObj = new UcViewGenericObj();
  

  constructor(private router : Router) {
   }

  ngOnInit(): void {
   this.ucViewObj.viewInput = "assets/ucviewgeneric/viewProduct.json";
  }

  back(){
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.PRODUCT_UC])
  }

}
