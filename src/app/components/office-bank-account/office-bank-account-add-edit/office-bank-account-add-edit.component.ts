import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-office-bank-account-add-edit',
  templateUrl: './office-bank-account-add-edit.component.html',
  styleUrls: ['./office-bank-account-add-edit.component.css']
})
export class OfficeBankAccountAddEditComponent implements OnInit {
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
