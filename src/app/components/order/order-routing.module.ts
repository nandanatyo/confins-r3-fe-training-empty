import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { OrderPagingComponent } from './order-paging/order-paging.component';
import { OrderViewComponent } from './order-view/order-view.component';

const routes: Routes = [
  { path: PathConstant.ORDER_PAGING, component: OrderPagingComponent },
  { path: PathConstant.ORDER_VIEW, component: OrderViewComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrderRoutingModule { }
