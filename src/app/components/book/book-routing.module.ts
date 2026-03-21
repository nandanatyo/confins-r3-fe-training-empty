import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { BookAddComponent } from './book-add/book-add.component';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookViewComponent } from './book-view/book-view.component';

const routes: Routes = [
  {
    path: PathConstant.BOOK_PAGING, component: BookPagingComponent
  },
  {
    path: PathConstant.BOOK_VIEW, component: BookViewComponent
  },
  {
    path: PathConstant.BOOK_ADD, component: BookAddComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BookRoutingModule { }
