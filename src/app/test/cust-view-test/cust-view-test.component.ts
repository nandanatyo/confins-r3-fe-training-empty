import { Component, OnInit } from '@angular/core';
import { UcViewGenericObj } from 'app/shared/model/uc-view-generic-obj.model';

@Component({
  selector: 'app-cust-view-test',
  templateUrl: './cust-view-test.component.html',
  styleUrls: ['./cust-view-test.component.css']
})
export class CustViewTestComponent implements OnInit {
  viewGenericObj: UcViewGenericObj = new UcViewGenericObj();

  constructor() { }

  ngOnInit(): void {
    this.viewGenericObj.viewInput = "./assets/ucviewgeneric/customer/viewCustomerTest.json";
  }

}
