import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-te-paging',
  templateUrl: './product-te-paging.component.html',
  styleUrls: ['./product-te-paging.component.css']
})
export class ProductTePagingComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Product_kadekntn";

   }

  ngOnInit(): void {
  }

   handler={
    callback: ($event) => this.callback($event)
  }

    callback($event){
    console.log($event);
  }

}
