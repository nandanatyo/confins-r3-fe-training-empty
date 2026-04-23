import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PathConstant } from "app/shared/PathConstant";
import { CustomerPagingComponent } from "./customer-paging/customer-paging.component";
import { CustomerViewComponent } from "./customer-view/customer-view.component";
import { CustomerAddComponent } from "./customer-add/customer-add.component";
import { CustomerPagingTeComponent } from "./customer-paging-te/customer-paging-te.component";
import { title } from "process";
import { UcTemplateComponent } from "@adins/uctemplate";

const routes: Routes = [
  { path: PathConstant.CUSTOMER_PAGING, component: CustomerPagingComponent },
  { path: PathConstant.CUSTOMER_VIEW, component: CustomerViewComponent },
  { path: PathConstant.CUSTOMER_ADD, component: CustomerAddComponent },
  {
    path: PathConstant.CUSTOMER_PAGING_TE,
    component: CustomerPagingTeComponent,
    data: {
      title: 'Customer Paging TE'
    }
  },
  {
    path: PathConstant.CUSTOMER_VIEW_TE,
    component: UcTemplateComponent,
    data: {
      title: 'Customer View TE',
      page: 'Customer_view_selflearn_akmal'
    }
  },
  {
    path: PathConstant.CUSTOMER_DETAIL_TE,
    component: UcTemplateComponent,
    data: {
      title: 'Customer Detail TE',
      page: 'Customer_detail_selflearn_akmal'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CustomerRoutingModule {}
