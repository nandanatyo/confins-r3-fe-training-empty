import { Component, OnInit } from '@angular/core';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';
import { Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';

@Component({
  selector: 'app-book-paging',
  templateUrl: './book-paging.component.html',
  styleUrls: ['./book-paging.component.css']
})
export class BookPagingComponent implements OnInit {
    inputPagingObj: UcPagingObj = new UcPagingObj()
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = "./assets/ucpaging/book/searchBook.json";
    this.inputPagingObj.pagingJson = "./assets/ucpaging/book/searchBook.json";
    this.inputPagingObj.deleteUrl = URLConstant.DeleteBook;
  }

  Add() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_ADD])
  }

}
