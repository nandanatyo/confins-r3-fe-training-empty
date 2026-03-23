import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PathConstant } from "app/shared/PathConstant";
import { OfficeViewComponent } from "./office-view/office-view.component";
import { OfficePagingComponent } from "./office-paging/office-paging.component";
import { OfficeAddEditComponent } from "./office-add-edit/office-add-edit.component";

const routes: Routes = [
  {
    path: PathConstant.OFFICE_PAGING,
    component: OfficePagingComponent,
  },
  {
    path: PathConstant.OFFICE_VIEW,
    component: OfficeViewComponent,
  },
  {
    path: PathConstant.OFFICE_ADD_EDIT,
    component: OfficeAddEditComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OfficeRoutingModule {}
