import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { OrderPagingComponent } from './order-paging/order-paging.component';
import { OrderViewComponent } from './order-view/order-view.component';
import { OrderPagingTeComponent } from './order-paging-te/order-paging-te.component';
import { title } from 'process';
import { UcTemplateComponent } from '@adins/uctemplate';

const routes: Routes = [
  { path: PathConstant.ORDER_PAGING, component: OrderPagingComponent },
  { path: PathConstant.ORDER_VIEW, component: OrderViewComponent },
  {
    path: PathConstant.ORDER_PAGING_TE,
    component: OrderPagingTeComponent,
    data: {
      title: 'Order Paging TE'
    }
  },
  {
    path: PathConstant.ORDER_VIEW_TE,
    component: UcTemplateComponent,
    data: {
      title: 'Order View TE',
      page: 'Order_view_selflearn_akmal'
    }
  },
  {
    path: PathConstant.ORDER_DETAIL_TE,
    component: UcTemplateComponent,
    data: {
      title: 'Order Detail TE',
      page: 'Order_detail_selflearn_akmal'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrderRoutingModule { }
