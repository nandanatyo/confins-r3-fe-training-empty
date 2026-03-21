import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { LoanDetailComponent } from './loan-detail/loan-detail.component';
import { LoanPagingComponent } from './loan-paging/loan-paging.component';
import { LoanViewComponent } from './loan-view/loan-view.component';

const routes: Routes = [
  {
    path: PathConstant.LOAN_PAGING, component: LoanPagingComponent
  },
  {
    path: PathConstant.LOAN_VIEW, component: LoanViewComponent
  },
  {
    path: PathConstant.LOAN_DETAIL, component: LoanDetailComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoanRoutingModule { }
