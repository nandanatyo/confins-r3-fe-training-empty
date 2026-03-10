import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PathConstant } from "app/shared/PathConstant";
import { ProductPagingComponent } from "./product-paging/product-paging.component";
import { ProductViewComponent } from "./product-view/product-view.component";

const routes: Routes = [
  {
    path: PathConstant.PRODUCT_PAGING_UC,
    component: ProductPagingComponent,
  },
  {
    path: PathConstant.PRODUCT_VIEW_UC,
    component: ProductViewComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductUcRoutingModule {}
