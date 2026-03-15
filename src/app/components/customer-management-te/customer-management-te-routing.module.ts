import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { CustomerManagementTePagingComponent } from './customer-management-te-paging/customer-management-te-paging.component';
import { CustomerManagementTeDetailComponent } from './customer-management-te-detail/customer-management-te-detail.component';

const routes: Routes = [
  {path: PathConstant.CUST_MANAGEMENT_TE_PAGING, component: CustomerManagementTePagingComponent},
  {path: PathConstant.CUST_MANAGEMENT_TE_DETAIL, component: CustomerManagementTeDetailComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerManagementTeRoutingModule { }
