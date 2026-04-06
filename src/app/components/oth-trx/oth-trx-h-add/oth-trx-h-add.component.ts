import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-oth-trx-h-add',
  templateUrl: './oth-trx-h-add.component.html',
  styleUrls: ['./oth-trx-h-add.component.css']
})
export class OthTrxHAddComponent implements OnInit {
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
