import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoanPagingComponent } from './loan-paging/loan-paging.component';
import { PathConstant } from 'app/shared/PathConstant';
import { LoanViewComponent } from './loan-view/loan-view.component';
import { LoanDetailComponent } from './loan-detail/loan-detail.component';

const routes: Routes = [
  
  {path: PathConstant.LOAN_PAGING, component: LoanPagingComponent},
  {path: PathConstant.LOAN_VIEW, component: LoanViewComponent},
  {path: PathConstant.LOAN_DETAIL, component: LoanDetailComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoanRoutingModule { }
