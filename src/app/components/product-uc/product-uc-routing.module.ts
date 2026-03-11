import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { ProductUcViewComponent } from './product-uc-view/product-uc-view.component';
import { ProductUcPagingComponent } from './product-uc-paging/product-uc-paging.component';

const routes: Routes = [
  { path: PathConstant.PRODUCT_UC_PAGING, component: ProductUcPagingComponent, data: { title: 'Product UC' } },
  { path: PathConstant.PRODUCT_UC_VIEW, component: ProductUcViewComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductUcRoutingModule { }
