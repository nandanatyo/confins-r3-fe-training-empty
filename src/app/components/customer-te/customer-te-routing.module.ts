import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { CustomerTePagingComponent } from './customer-te-paging/customer-te-paging.component';
import { CustomerTeViewComponent } from './customer-te-view/customer-te-view.component';

const routes: Routes = [
  {
    path: PathConstant.CUSTOMER_TE_PAGING, component: CustomerTePagingComponent,
  },
  {
    path: PathConstant.CUSTOMER_TE_VIEW, component: CustomerTeViewComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerTeRoutingModule { }
