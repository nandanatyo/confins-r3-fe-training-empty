import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { CustomerViewComponent } from './customer-view/customer-view.component';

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
      },
      {
        path: PathConstant.CUSTOMER_VIEW,
        component: CustomerViewComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
