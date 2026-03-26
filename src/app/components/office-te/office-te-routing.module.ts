import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OfficeTePagingComponent } from './office-te-paging/office-te-paging.component';
import { PathConstant } from 'app/shared/PathConstant';
import { OfficeTeViewComponent } from './office-te-view/office-te-view.component';
import { OfficeTeDetailComponent } from './office-te-detail/office-te-detail.component';

const routes: Routes = [
  {path:PathConstant.OFFICE_TE_PAGING ,component: OfficeTePagingComponent},
  {path:PathConstant.OFFICE_TE_VIEW ,component: OfficeTeViewComponent},
  {path:PathConstant.OFFICE_TE_DETAIL ,component: OfficeTeDetailComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficeTeRoutingModule { }
