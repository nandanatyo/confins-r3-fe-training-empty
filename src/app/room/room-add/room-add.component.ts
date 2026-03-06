import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { ResRoomObj } from "app/shared/model/response/room/res-room-obj.model";
import { ResRoomTypeObj } from "app/shared/model/response/room/res-room-type-obj.model";
import { Room } from "app/shared/model/room/room.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-room-add",
  templateUrl: "./room-add.component.html",
  styleUrls: ["./room-add.component.css"],
})
export class RoomAddComponent implements OnInit {
  RoomTypes: Array<ResRoomTypeObj> = new Array<ResRoomTypeObj>();
  ListRoom: Array<ResRoomObj> = new Array<ResRoomObj>();
  FormRoom = this.fb.group({
    RoomNumber: ["", Validators.required],
    Price: [0, [Validators.required, Validators.min(1)]],
    MaxCapacity: [
      0,
      [Validators.required, Validators.min(1), Validators.max(4)],
    ],
    RoomStatus: ["", Validators.required],
    RoomType: ["", Validators.required],
    ConnectingWith: [""],
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.http
      .post(URLConstant.GetAllActiveRoomTypes, {})
      .subscribe((res: any) => {
        this.RoomTypes = res.ListRoomTypes;
      });
    this.http
      .post(URLConstant.GetAllAvailableRooms, {})
      .subscribe((res: any) => {
        this.ListRoom = res.ListRoom;
      });
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }

  AddRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }
    const formValue = this.FormRoom.value;
    const roomData: Room = {
      RoomId: null,
      RoomNumber: formValue.RoomNumber,
      RoomStat: formValue.RoomStatus,
      PricePerNight: formValue.Price,
      MaxCapacity: formValue.MaxCapacity,
      RoomTypeId: formValue.RoomType,
      ConnectedRoomId:
        formValue.ConnectingWith === "" ? null : formValue.ConnectingWith,
    };

    this.http.post(URLConstant.AddRoom, roomData).subscribe((res: any) => {
      this.router.navigate([NavigationConstant.ROOM_PAGING], {});
    });
  }
}
