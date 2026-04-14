import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { UcViewGenericObj } from 'app/shared/model/uc-view-generic-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-order-view',
  templateUrl: './order-view.component.html',
  styleUrls: ['./order-view.component.css']
})
export class OrderViewComponent implements OnInit {
  ucViewObj: UcViewGenericObj = new UcViewGenericObj();
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = '../assets/ucviewgeneric/viewOrder.json';
  }

  back() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.ORDER_MANAGEMENT])
  }

}
