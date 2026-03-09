import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { ProductUcPagingComponent } from './product-uc-paging/product-uc-paging.component';
import { ProductUcViewComponent } from './product-uc-view/product-uc-view.component';

const routes: Routes = [
     {
        path: PathConstant.PRODUCT_UC_PAGING,
        component: ProductUcPagingComponent
      },
      {
        path: PathConstant.PRODUCT_UC_VIEW,
        component: ProductUcViewComponent
      }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductUcRoutingModule { }
