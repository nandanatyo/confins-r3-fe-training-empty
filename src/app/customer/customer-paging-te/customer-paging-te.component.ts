import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-customer-paging-te',
  templateUrl: './customer-paging-te.component.html',
  styleUrls: ['./customer-paging-te.component.css']
})
export class CustomerPagingTeComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Customerpaging_teresa";
  }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event) => this.callback($event)
  };

  callback(ev) {
    let rowObj = ev.RowObj;
    if (ev.Key == "TestCallback") {
      alert("Success Callback")
    }
  }
}
