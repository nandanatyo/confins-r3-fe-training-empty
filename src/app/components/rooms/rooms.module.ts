import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { RoomsRoutingModule } from "./rooms-routing.module";
import { RoomsEditComponent } from "./rooms-edit/rooms-edit.component";
import { RoomsViewComponent } from "./rooms-view/rooms-view.component";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { RoomsPagingComponent } from "./rooms-paging/rooms-paging.component";
import { RoomsAddComponent } from "./rooms-add/rooms-add.component";

@NgModule({
  declarations: [RoomsEditComponent, RoomsViewComponent, RoomsPagingComponent, RoomsAddComponent],
  imports: [
    CommonModule,
    RoomsRoutingModule,
    ReactiveFormsModule,
    FormsModule,
  ],
})
export class RoomsModule {}
