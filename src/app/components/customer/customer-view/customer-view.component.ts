import { Component, OnInit } from '@angular/core';
import { UcViewGenericObj } from '../../../shared/model/uc-view-generic-obj.model';
import { Router } from '@angular/router';
import { AdInsHelperService } from '../../../shared/services/AdInsHelper.service';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';
 
@Component({
  selector: 'app-customer-view',
  templateUrl: './customer-view.component.html',
  styleUrls: ['./customer-view.component.css']
})
export class CustomerViewComponent implements OnInit {
  ucViewObj: UcViewGenericObj = new UcViewGenericObj();

  constructor(private router : Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = '../assets/ucviewgeneric/viewcustomer.json';
  }

  back() {
    AdInsHelper.RedirectUrl(this.router,
      [NavigationConstant.CUSTOMER_MANAGEMENT]);
  }

}
