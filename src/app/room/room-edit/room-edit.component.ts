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
  selector: "app-room-edit",
  templateUrl: "./room-edit.component.html",
  styleUrls: ["./room-edit.component.css"],
})
export class RoomEditComponent implements OnInit {
  RoomTypes: Array<ResRoomTypeObj> = new Array<ResRoomTypeObj>();
  ListRoom: Array<ResRoomObj> = new Array<ResRoomObj>();
  private roomId: number;
  FormRoom = this.fb.group({
    RoomNumber: ["", Validators.required],
    Price: [0, [Validators.required, Validators.min(1)]],
    RoomStatus: ["", Validators.required],
    MaxCapacity: [
      0,
      [Validators.required, Validators.min(1), Validators.max(4)],
    ],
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
    this.route.queryParams.subscribe((params) => {
      const roomNumber = params["Number"];

      if (roomNumber) {
        this.http
          .post(URLConstant.GetAllAvailableRooms, { Number: roomNumber })
          .subscribe((res: any) => {
            this.ListRoom = res.ListRoom;
          });
        this.http
          .post(URLConstant.GetRoomByRoomNumber, { Number: roomNumber })
          .subscribe((res: any) => {
            console.log(res);
            this.roomId = res.RoomId;
            this.FormRoom.patchValue({
              RoomId: res.RoomId,
              RoomNumber: res.RoomNumber,
              RoomStatus: res.RoomStat,
              Price: res.PricePerNight,
              MaxCapacity: res.MaxCapacity,
              RoomType: res.RoomTypeId,
              ConnectingWith:
                res.ConnectedRoomId != null
                  ? res.ConnectedRoomId.toString()
                  : "",
            });
          });
      } else this.BackToPaging();
    });
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }

  EditRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }
    const formValue = this.FormRoom.value;
    const roomData: Room = {
      RoomId: this.roomId,
      RoomNumber: formValue.RoomNumber,
      RoomStat: formValue.RoomStatus,
      PricePerNight: formValue.Price,
      MaxCapacity: formValue.MaxCapacity,
      RoomTypeId: formValue.RoomType,
      ConnectedRoomId:
        formValue.ConnectingWith === "" ? null : formValue.ConnectingWith,
    };
    console.log(roomData)
    this.http.post(URLConstant.EditRoom, roomData).subscribe((res: any) => {
      this.router.navigate([NavigationConstant.ROOM_PAGING], {});
    });
  }
}
