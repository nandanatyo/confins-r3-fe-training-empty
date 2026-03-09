import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { UcProductPagingComponent } from './uc-product-paging/uc-product-paging.component';
import { UcProductViewComponent } from './uc-product-view/uc-product-view.component';

const routes: Routes = [
  { path: PathConstant.UC_PRODUCT_PAGING, component: UcProductPagingComponent },
  { path: PathConstant.UC_PRODUCT_VIEW, component: UcProductViewComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UcProductRoutingModule { }
