import { Component, OnInit } from '@angular/core';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { UcViewGenericObj } from '../../../shared/model/uc-view-generic-obj.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-guestuc-view',
  templateUrl: './guestuc-view.component.html',
  styleUrls: ['./guestuc-view.component.css']
})
export class GuestucViewComponent implements OnInit {

  ucViewObj: UcViewGenericObj = new UcViewGenericObj();
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = '../assets/ucviewgeneric/viewGuestuc.json';
  }

  back() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUESTUC_MANAGEMENT])
  }

}
