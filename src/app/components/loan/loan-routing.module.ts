import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LoanPagingComponent } from "./loan-paging/loan-paging.component";
import { LoanAddComponent } from "./loan-add/loan-add.component";
import { LoanViewComponent } from "./loan-view/loan-view.component";

const routes: Routes = [
  {
    path: "",
    children: [
      {
        path: "LoanPaging",
        component: LoanPagingComponent,
      },
      {
        path: "LoanAdd",
        component: LoanAddComponent,
      },
      {
        path: "LoanView",
        component: LoanViewComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LoanRoutingModule {}
