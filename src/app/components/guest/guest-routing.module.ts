import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { GuestViewComponent } from './guest-view/guest-view.component';
import { GuestAddEditComponent } from './guest-add-edit/guest-add-edit.component';
 
const routes: Routes = [
  {path: PathConstant.GUEST_PAGING, component: GuestPagingComponent},
  {path: PathConstant.GUEST_VIEW, component: GuestViewComponent},
  {path: PathConstant.GUEST_REGISTRATION, component: GuestAddEditComponent},
]
 
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GuestRoutingModule { }