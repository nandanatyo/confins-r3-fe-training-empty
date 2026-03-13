import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-customer-te-view',
  templateUrl: './customer-te-view.component.html',
  styleUrls: ['./customer-te-view.component.css']
})
export class CustomerTeViewComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Customerview_devanp";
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
