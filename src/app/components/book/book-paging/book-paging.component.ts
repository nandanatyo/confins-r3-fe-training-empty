import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-book-paging',
  templateUrl: './book-paging.component.html',
  styleUrls: ['./book-paging.component.css']
})
export class BookPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputPagingObj._url = "./assets/ucpaging/book/searchBook.json";
    this.inputPagingObj.pagingJson = "./assets/ucpaging/book/searchBook.json";
    this.inputPagingObj.deleteUrl = URLConstant.DeleteBookUrl;
  }

  Add(): void {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_ADD]);
  }

}
