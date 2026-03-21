import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { LoanPagingComponent } from './loan-paging/loan-paging.component';
import { LoanViewComponent } from './loan-view/loan-view.component';
import { LoanAddComponent } from './loan-add/loan-add.component';
import { LoanReturnComponent } from './loan-return/loan-return.component';

const routes: Routes = [
  {
    path: PathConstant.LOAN_PAGING, component: LoanPagingComponent,
  },
  {
    path: PathConstant.LOAN_VIEW, component: LoanViewComponent,
  },
  {
    path: PathConstant.LOAN_ADD, component: LoanAddComponent,
  },
  {
    path: PathConstant.LOAN_RETURN, component: LoanReturnComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoanRoutingModule { }
