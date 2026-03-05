import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { ProductPagingComponent } from './product-paging/product-paging.component';
import { title } from 'process';
import { ProductViewComponent } from './product-view/product-view.component';
import { ProductAddComponent } from './product-add/product-add.component';
import { ProductEditComponent } from './product-edit/product-edit.component';

const routes: Routes = [
  {
    path: PathConstant.PRODUCT_PAGING,
    component: ProductPagingComponent
  },
  {
    path: PathConstant.PRODUCT_VIEW,
    component: ProductViewComponent
  },
  {
    path: PathConstant.PRODUCT_ADD,
    component: ProductAddComponent
  },
  {
    path: PathConstant.PRODUCT_EDIT,
    component: ProductEditComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductRoutingModule { }
