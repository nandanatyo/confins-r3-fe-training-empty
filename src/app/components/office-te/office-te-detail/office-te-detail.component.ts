import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-office-te-detail',
  templateUrl: './office-te-detail.component.html',
  styleUrls: ['./office-te-detail.component.css']
})
export class OfficeTeDetailComponent implements OnInit {
pageName: string;
  constructor() {
    this.pageName = "Officedetail_darlene";
   }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event) => this.callback($event)
  };

  callback(ev){
    console.log(ev)
  };

}
