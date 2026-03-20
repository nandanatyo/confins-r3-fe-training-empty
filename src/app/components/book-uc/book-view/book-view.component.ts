import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { UcViewGenericObj } from '../../../shared/model/uc-view-generic-obj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-book-view',
  templateUrl: './book-view.component.html',
  styleUrls: ['./book-view.component.css']
})
export class BookViewComponent implements OnInit {

  ucViewObj: UcViewGenericObj = new UcViewGenericObj();
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = '../assets/ucviewgeneric/viewBook.json'
  }

  back() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_UC_MANAGEMENT]);
  }

}
