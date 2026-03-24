import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-management-detail',
  templateUrl: './employee-management-detail.component.html',
  styleUrls: ['./employee-management-detail.component.css']
})
export class EmployeeManagementDetailComponent implements OnInit {
EmployeeId: number = 0;

  lookupZipcode: any = {
    urlJson: './assets/json/lookup/lookup-zipcode.json'
  };

  FormEmployee = this.fb.group({
    EmployeeName: ['', Validators.required],
    KtpNo: ['', Validators.required],
    IsMarried: [false],
    Gender: ['M'],
    JoinDate: ['', Validators.required],
    EmployeeAddress: [''],
    PhoneNumber: [''],
    RefZipcodeId: [0],
    Zipcode: [''],
    Kelurahan: [''],
    Kecamatan: [''],
    Kota: [''],
    ContractStatus: ['Intern']
  });

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {}

  GetLookupZipcodeValue(event: any) {
    this.FormEmployee.patchValue({
      RefZipcodeId: event.RefZipcodeId,
      Zipcode: event.Zipcode,
      Kelurahan: event.Kelurahan,
      Kecamatan: event.Kecamatan,
      Kota: event.City
    });
  }

  AddEditEmployee() {
    console.log(this.FormEmployee.value);
  }

  BackToPaging() {

  }
}