import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PathConstant } from "app/shared/PathConstant";
import { LoanPagingComponent } from "./loan-paging/loan-paging.component";
import { LoanViewComponent } from "./loan-view/loan-view.component";
import { LoanDetailsComponent } from "./loan-details/loan-details.component";

const routes: Routes = [
  {
    path: PathConstant.LOAN_PAGING,
    component: LoanPagingComponent,
  },
  {
    path: PathConstant.LOAN_VIEW,
    component: LoanViewComponent,
  },
  {
    path: PathConstant.LOAN_DETAILS,
    component: LoanDetailsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LoanRoutingModule {}
