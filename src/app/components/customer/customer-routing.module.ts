import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { CustomerViewComponent } from './customer-view/customer-view.component';
import { CustomerAddComponent } from './customer-add/customer-add.component';
import { CustomerEditComponent } from './customer-edit/customer-edit.component';

const routes: Routes = [
  {
    path: PathConstant.CUSTOMER_PAGING, component: CustomerPagingComponent
  },
  {
    path: PathConstant.CUSTOMER_VIEW, component: CustomerViewComponent
  },
  {
    path: PathConstant.CUSTOMER_ADD, component: CustomerAddComponent
  },
  {
    path: PathConstant.CUSTOMER_EDIT, component: CustomerEditComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
