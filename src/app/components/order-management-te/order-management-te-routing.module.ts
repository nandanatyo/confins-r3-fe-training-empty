import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderManagementTePagingComponent } from 'app/components/order-management-te/order-management-te-paging/order-management-te-paging.component';
import { PathConstant } from 'app/shared/PathConstant';
import { OrderManagementTeViewComponent } from './order-management-te-view/order-management-te-view.component';
import { OrderManagementTeDetailComponent } from './order-management-te-detail/order-management-te-detail.component';

const routes: Routes = [
  {
    path: PathConstant.ORDER_MANAGEMENT_TE_PAGING, component: OrderManagementTePagingComponent
  },
  {
    path: PathConstant.ORDER_MANAGEMENT_TE_VIEW, component: OrderManagementTeViewComponent
  },
    {
    path: PathConstant.ORDER_MANAGEMENT_TE_DETAIL, component: OrderManagementTeDetailComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderManagementTERoutingModule { }
