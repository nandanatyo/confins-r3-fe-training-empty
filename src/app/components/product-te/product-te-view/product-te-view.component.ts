import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-te-view',
  templateUrl: './product-te-view.component.html',
  styleUrls: ['./product-te-view.component.css']
})
//lol
export class ProductTeViewComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Productview_justincl";
  }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event) => this.callback($event)
  };

  callback(ev) {
    console.log(ev)
  }
}
