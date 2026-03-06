import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: PathConstant.CUSTOMER_PAGING,
        component: CustomerPagingComponent,
        data: {
            title: 'Customer'
          }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
