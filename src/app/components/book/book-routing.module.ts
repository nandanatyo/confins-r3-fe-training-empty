import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookViewComponent } from './book-view/book-view.component';
import { PathConstant } from 'app/shared/PathConstant';
import { BookDetailsComponent } from './book-details/book-details.component';

const routes: Routes = [
  { path: PathConstant.BOOK_PAGING, component: BookPagingComponent },
  { path: PathConstant.BOOK_VIEW, component: BookViewComponent },
  { path: PathConstant.BOOK_DETAILS, component: BookDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BookRoutingModule { }
