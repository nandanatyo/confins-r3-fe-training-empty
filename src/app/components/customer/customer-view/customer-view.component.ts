import { Component, OnInit } from '@angular/core';
import { UcViewGenericObj } from 'app/shared/model/uc-view-generic-obj.model';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-customer-view',
  templateUrl: './customer-view.component.html',
  styleUrls: ['./customer-view.component.css']
})
export class CustomerViewComponent implements OnInit {
  ucViewObj: UcViewGenericObj = new UcViewGenericObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = '../assets/ucviewgenerice/viewCustomer.json';
  }

  back(){
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.CUSTOMER_MANAGEMENT])
  }

}
