import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cust-detail-te-test',
  templateUrl: './cust-detail-te-test.component.html',
  styleUrls: ['./cust-detail-te-test.component.css']
})
export class CustDetailTeTestComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Customerdetailtest_teresa";
  }

  ngOnInit(): void {
  }

}
