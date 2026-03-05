import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { CustomerAddComponent } from './customer-add/customer-add.component';

const routes: Routes = [{
  path: PathConstant.CUSTOMER_PAGING, component: CustomerPagingComponent,
},
{
  path: PathConstant.CUSTOMER_ADD, component: CustomerAddComponent,
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
