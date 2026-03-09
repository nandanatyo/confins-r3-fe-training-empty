import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UcViewGenericObj } from 'app/shared/model/uc-view-generic-obj.model'
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-customer-view',
  templateUrl: './customer-view.component.html',
  styleUrls: ['./customer-view.component.css']
})
export class CustomerViewComponent implements OnInit {
  ucViewObj: UcViewGenericObj = new UcViewGenericObj();
  constructor(private router : Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = '../assets/ucviewgeneric/viewCustomer.json' // samain sama filenya
  }

  back() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.CUSTOMER_PAGING])
  }

}
