import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {

  isPaging: boolean = true;
  EditByCode: string = "";

  constructor() { }

  ngOnInit(): void {
  }

  ChangePagingAndDetail(ev: boolean)
  {
    this.EditByCode = "";
    this.isPaging = ev;
  }
  
  SendIdToDetail(ev: string)
  {
    this.isPaging = false;
    this.EditByCode = ev;
  }
}
