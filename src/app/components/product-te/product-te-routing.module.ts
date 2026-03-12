import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { ProductTeViewComponent } from './product-te-view/product-te-view.component';
import { ProductTePagingComponent } from './produt-te-paging/product-te-paging.component';

const routes: Routes = [
  {
        path: PathConstant.PRODUCT_TE_PAGING, component: ProductTePagingComponent
  },
  {
        path: PathConstant.PRODUCT_TE_VIEW, component: ProductTeViewComponent

  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductTeRoutingModule { }
