import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-customer-te-add',
  templateUrl: './customer-te-add.component.html',
  styleUrls: ['./customer-te-add.component.css']
})
export class CustomerTeAddComponent implements OnInit {
pageName: string;
  constructor() {
    this.pageName = "Customeradd_devanp"
   }

  ngOnInit(): void {
  }

    handler = {
    callback: ($event) => this.callback($event)
  };

  callback(ev) {
    console.log(ev);
  }
}
