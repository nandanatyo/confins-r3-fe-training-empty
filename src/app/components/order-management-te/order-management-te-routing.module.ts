import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { OrderManagementPagingComponent } from './order-management-paging/order-management-paging.component';
import { OrderManagementViewComponent } from './order-management-view/order-management-view.component';
import { OrderManagementDetailComponent } from './order-management-detail/order-management-detail.component';

const routes: Routes = [
  {
    path: PathConstant.ORDER_PAGING, component: OrderManagementPagingComponent,
    },
    {
    path: PathConstant.ORDER_VIEW, component: OrderManagementViewComponent,
    },
    {
    path: PathConstant.ORDER_DETAIL, component: OrderManagementDetailComponent,
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderManagementTERoutingModule { }
