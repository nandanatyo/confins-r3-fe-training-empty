import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookRoutingModule } from './book-routing.module';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookAddComponent } from './book-add/book-add.component';
import { BookViewComponent } from './book-view/book-view.component';


@NgModule({
  declarations: [
    BookPagingComponent,
    BookAddComponent,
    BookViewComponent
  ],
  imports: [
    CommonModule,
    BookRoutingModule
  ]
})
export class BookModule { }
