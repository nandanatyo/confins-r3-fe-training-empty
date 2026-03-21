import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { BookManagementPagingComponent } from './book-management-paging/book-management-paging.component';
import { BookManagementDetailComponent } from './book-management-detail/book-management-detail.component';
import { BookManagementViewComponent } from './book-management-view/book-management-view.component';

const routes: Routes = [
  {path: PathConstant.BOOK_PAGING, component: BookManagementPagingComponent},
  {path: PathConstant.BOOK_VIEW, component: BookManagementViewComponent},
  {path: PathConstant.BOOK_DETAIL, component: BookManagementDetailComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BookManagementRoutingModule { }
