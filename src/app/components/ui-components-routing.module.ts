import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PathConstant } from '../shared/PathConstant';
import { ProductPagingComponent } from './product/product-paging/product-paging.component';

const routes: Routes =
  [
    { path: PathConstant.PRODUCT_PAGING, component: ProductPagingComponent }
  ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UIComponentsRoutingModule { }
