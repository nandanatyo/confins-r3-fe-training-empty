import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { UcViewGenericObj } from 'app/shared/model/uc-view-generic-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-uc-product-view',
  templateUrl: './uc-product-view.component.html',
  styleUrls: ['./uc-product-view.component.css']
})
export class UcProductViewComponent implements OnInit {
  ucViewObj: UcViewGenericObj = new UcViewGenericObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = './assets/ucviewgeneric/viewProduct.json';

  }

  back() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.UC_PRODUCT_PAGING])
  }
}
