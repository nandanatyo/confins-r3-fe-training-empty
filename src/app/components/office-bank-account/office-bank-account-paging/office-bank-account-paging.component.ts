import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-office-bank-account-paging',
  templateUrl: './office-bank-account-paging.component.html',
  styleUrls: ['./office-bank-account-paging.component.css']
})
export class OfficeBankAccountPagingComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "";
   }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event) => this.callback($event)
  }

  callback(ev){
    console.log(ev)
  }

}
