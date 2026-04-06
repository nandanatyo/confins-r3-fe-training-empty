import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-oth-trx-d-add-edit',
  templateUrl: './oth-trx-d-add-edit.component.html',
  styleUrls: ['./oth-trx-d-add-edit.component.css']
})
export class OthTrxDAddEditComponent implements OnInit {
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
