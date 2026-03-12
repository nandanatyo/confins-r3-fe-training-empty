import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: PathConstant.PRODUCT_MANAGEMENT_TE_PAGING, component: ProductManagementPagingComponent },
  //{ path: PathConstant.PRODUCT_MANAGEMENT_TE_VIEW, component: ProductManagementTeViewComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductManagementTeRoutingModule { }
