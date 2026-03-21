import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { UcViewGenericObj } from 'app/shared/model/uc-view-generic-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-book-management-view',
  templateUrl: './book-management-view.component.html',
  styleUrls: ['./book-management-view.component.css']
})
export class BookManagementViewComponent implements OnInit {
ucViewObj : UcViewGenericObj = new UcViewGenericObj();

  constructor(private router : Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = "assets/ucviewgeneric/viewBook.json";

  }

  back(){
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING])
  }
}

  