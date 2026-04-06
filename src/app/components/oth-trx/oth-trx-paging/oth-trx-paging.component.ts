import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-oth-trx-paging',
  templateUrl: './oth-trx-paging.component.html',
  styleUrls: ['./oth-trx-paging.component.css']
})
export class OthTrxPagingComponent implements OnInit {
  pageName : string;

  constructor() {
    this.pageName = "";
   }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event : any) => this.callback($event)
  }

  callback(ev: any){
    console.log(ev)
  }

}
