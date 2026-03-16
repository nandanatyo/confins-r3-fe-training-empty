import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderManagementPagingComponent } from './order-management-paging/order-management-paging.component';
import { PathConstant } from '../../shared/PathConstant';
import { OrderManagementTeViewComponent } from './order-management-te-view/order-management-te-view.component';
import { OrderManagementTeDetailComponent } from './order-management-te-detail/order-management-te-detail.component';

const routes: Routes = [
  { path: PathConstant.ORDER_MANAGEMENT_TE_PAGING, component: OrderManagementPagingComponent },
  { path: PathConstant.ORDER_MANAGEMENT_TE_VIEW, component: OrderManagementTeViewComponent },
  { path: PathConstant.ORDER_MANAGEMENT_TE_DETAIL, component: OrderManagementTeDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderManagementTERoutingModule { }
