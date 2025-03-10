import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-customer-detail-te',
  templateUrl: './customer-detail-te.component.html',
  styleUrls: ['./customer-detail-te.component.css']
})
export class CustomerDetailTeComponent implements OnInit {
  pageName: string;
  Form: FormGroup = this.fb.group({});

  constructor(private fb: FormBuilder) {
    this.pageName = "Customerdetail_teresa";
  }

  ngOnInit(): void {
  }

  onFormCreate(fg: FormGroup)
  {
    this.Form = fg;
  }

  handler = {
    callback: ($event) => this.callback($event)
  };

  callback(ev) {
    console.log(this.Form)
    if (ev == "RefIdentityTypeId") {
    }
  }

}
