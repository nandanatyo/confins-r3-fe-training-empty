import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-oth-trx-h-add-edit',
  templateUrl: './oth-trx-h-add-edit.component.html',
  styleUrls: ['./oth-trx-h-add-edit.component.css']
})
export class OthTrxHAddEditComponent implements OnInit {
  pageName : string;

  constructor() {
    this.pageName = "";
   }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event: any) => this.callback($event)
  }

  callback(ev: any){
    console.log(ev)
  }

}
