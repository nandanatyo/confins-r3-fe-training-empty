import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { OrderManagementTePagingComponent } from './order-management-te-paging/order-management-te-paging.component';
import { OrderManagementTeViewComponent } from './order-management-te-view/order-management-te-view.component';
import { OrderManagementTeDetailsComponent } from './order-management-te-details/order-management-te-details.component';

const routes: Routes = [
  {
    path: PathConstant.ORDER_TE_PAGING,
    component: OrderManagementTePagingComponent,
  },
  {
    path: PathConstant.ORDER_TE_VIEW,
    component: OrderManagementTeViewComponent,
  },
  {
    path: PathConstant.ORDER_TE_DETAILS,
    component: OrderManagementTeDetailsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderManagementTERoutingModule { }
