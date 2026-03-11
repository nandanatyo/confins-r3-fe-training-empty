import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';

import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { GuestViewComponent } from './guest-view/guest-view.component';
import { GuestAddComponent } from './guest-add/guest-add.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: PathConstant.GUEST_PAGING,
        component: GuestPagingComponent
      },
      {
        path: PathConstant.GUEST_VIEW,
        component: GuestViewComponent
      },
      {
        path: PathConstant.GUEST_ADD,
        component: GuestAddComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GuestRoutingModule {}