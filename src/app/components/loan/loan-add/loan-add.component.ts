import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-loan-add',
  templateUrl: './loan-add.component.html',
  styleUrls: ['./loan-add.component.css']
})
export class LoanAddComponent implements OnInit {
pageName: string;

  constructor() {
    this.pageName = "Exercise2_kadekntn_addedit";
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