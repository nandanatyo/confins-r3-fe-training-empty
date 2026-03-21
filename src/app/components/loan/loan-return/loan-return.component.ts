import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-loan-return',
  templateUrl: './loan-return.component.html',
  styleUrls: ['./loan-return.component.css']
})
export class LoanReturnComponent implements OnInit {
  // TE-nya gabisa di akses, "This Site Can't Be Reached"
  // Jadi untuk Return Loan belum 100% selesai di sisi TE-nya
  pageName: string;
  constructor() {
    this.pageName = "Exercise_dhitan_loanreturn"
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
