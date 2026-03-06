import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { PathConstant } from '../../shared/PathConstant';

const routes: Routes = [
  { path: PathConstant.CUSTOMER_PAGING, component: CustomerPagingComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
