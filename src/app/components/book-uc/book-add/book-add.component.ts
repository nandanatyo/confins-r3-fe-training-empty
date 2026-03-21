import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { ReqAddBookObj } from '../../../shared/model/book/req-add-book-obj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { NGXToastrService } from '../../../shared/services/toastr.service';

@Component({
  selector: 'app-book-add',
  templateUrl: './book-add.component.html',
  styleUrls: ['./book-add.component.css']
})
export class BookAddComponent implements OnInit {

  FormBook = this.fb.group({
    BookTitle: ['', Validators.required],
    BookAuthorName: ['', Validators.required],
    BookPublisher: ['', Validators.required],
    BookCategory: ['', Validators.required],
    StockAvailable: ['', Validators.required],
    PublishDate: ['', Validators.required]
  })

  constructor(private router: Router, private fb: FormBuilder, private route: ActivatedRoute, private toastr: NGXToastrService, private http: HttpClient) { }

  ngOnInit(): void {
  }

  AddBook() {
    let reqObj = new ReqAddBookObj(); // Buat di model
    reqObj.BookTitle = this.FormBook.controls.BookTitle.value;
    reqObj.BookAuthorName = this.FormBook.controls.BookAuthorName.value;
    reqObj.PublishDate = this.FormBook.controls.PublishDate.value;
    reqObj.BookPublisher = this.FormBook.controls.BookPublisher.value;
    reqObj.BookCategory = this.FormBook.controls.BookCategory.value;
    reqObj.StockAvailable = this.FormBook.controls.StockAvailable.value;

    this.http.post(URLConstant.AddBook, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_UC_PAGING]);
      }
    )
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_UC_PAGING])
  }

  Check() {
    const invalid = [];
    const controls = this.FormBook.controls;
    for (const name in controls) {
      if (controls[name].invalid) {
        invalid.push(name);
      }
    }
    console.log(invalid)
    console.log(this.FormBook)
  }
}
