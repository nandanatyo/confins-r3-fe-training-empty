import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { OrderTePagingComponent } from './order-te-paging/order-te-paging.component';
import { OrderTeViewComponent } from './order-te-view/order-te-view.component';
import { OrderTeDetailsComponent } from './order-te-details/order-te-details.component';

const routes: Routes = [
  {
    path: PathConstant.ORDER_TE_PAGING, component: OrderTePagingComponent
  },
  {
    path: PathConstant.ORDER_TE_VIEW, component: OrderTeViewComponent
  },
  {
    path: PathConstant.ORDER_TE_DETAILS, component: OrderTeDetailsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderTeRoutingModule { }
