import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductPagingComponent } from './product-paging/product-paging.component';
import { PathConstant } from '../../shared/PathConstant';

const routes: Routes = [
  { path: PathConstant.PRODUCT_PAGING, component: ProductPagingComponent },
  { path: PathConstant.PRODUCT_VIEW, component: ProductPagingComponent },
  { path: PathConstant.PRODUCT_ADD, component: ProductPagingComponent },
  { path: PathConstant.PRODUCT_EDIT, component: ProductPagingComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductRoutingModule { }
