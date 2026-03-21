import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { LoanManagementDetailComponent } from './loan-management-detail/loan-management-detail.component';
import { LoanManagementViewComponent } from './loan-management-view/loan-management-view.component';
import { LoanManagementPagingComponent } from './loan-management-paging/loan-management-paging.component';

const routes: Routes = [
  {path: PathConstant.LOAN_PAGING, component: LoanManagementPagingComponent},
  {path: PathConstant.LOAN_VIEW, component: LoanManagementViewComponent},
  {path: PathConstant.LOAN_DETAIL, component: LoanManagementDetailComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoanManagementRoutingModule { }
