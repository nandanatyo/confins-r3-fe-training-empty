import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { GuestViewComponent } from './guest-view/guest-view.component';
import { GuestAddComponent } from './guest-add/guest-add.component';
import { GuestEditComponent } from './guest-edit/guest-edit.component';

const routes: Routes = [
  {
    path: PathConstant.GUEST_PAGING, component: GuestPagingComponent
  },
  {
    path: PathConstant.GUEST_VIEW, component: GuestViewComponent
  },
  {
    path: PathConstant.GUEST_ADD, component: GuestAddComponent
  },
  {
    path: PathConstant.GUEST_EDIT, component: GuestEditComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GuestRoutingModule { }
