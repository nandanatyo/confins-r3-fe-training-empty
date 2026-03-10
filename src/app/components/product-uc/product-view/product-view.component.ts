import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

import { AdInsHelper } from '../../../shared/AdInsHelper';

import { UcViewGenericObj } from '../../../shared/model/uc-view-generic-obj.model';

import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({

  selector: 'app-product-view',

  templateUrl: './product-view.component.html',

  styleUrls: ['./product-view.component.css']

})

export class ProductViewComponent implements OnInit {

  ucViewObj: UcViewGenericObj = new UcViewGenericObj();

  constructor(private router: Router) { }

  ngOnInit(): void {

    this.ucViewObj.viewInput = '../assets/ucviewgeneric/viewProduct.json'

  }

  back() {

    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.PRODUCT_UC_MANAGEMENT]);

  }

}

