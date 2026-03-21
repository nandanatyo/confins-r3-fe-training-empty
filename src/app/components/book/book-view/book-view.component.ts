import { Component, OnInit } from '@angular/core';
import { UcViewGenericObj } from '../../../shared/model/uc-view-generic-obj.model';
import { Router } from '@angular/router';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';

@Component({
  selector: 'app-book-view',
  templateUrl: './book-view.component.html',
  styleUrls: ['./book-view.component.css']
})
export class BookViewComponent implements OnInit {
  ucViewObj: UcViewGenericObj = new UcViewGenericObj();
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.ucViewObj.viewInput = '../assets/ucviewgeneric/viewBook.json';
  }
  back() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_MANAGEMENT]);
  }

}
