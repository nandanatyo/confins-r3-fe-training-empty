import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { LoanPagingComponent } from './loan-paging/loan-paging.component';
import { LoanDetailComponent } from './loan-detail/loan-detail.component';
import { LoanViewComponent } from './loan-view/loan-view.component';

const routes: Routes = [
  { path: PathConstant.LOAN_PAGING, component: LoanPagingComponent, data: { title: 'Book' } },
  { path: PathConstant.LOAN_DETAIL, component: LoanDetailComponent },
  { path: PathConstant.LOAN_VIEW, component: LoanViewComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoanRoutingModule { }
