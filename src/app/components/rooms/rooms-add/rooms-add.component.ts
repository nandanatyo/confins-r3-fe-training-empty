import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-rooms-add",
  templateUrl: "./rooms-add.component.html",
  styleUrls: ["./rooms-add.component.css"],
})
export class RoomsAddComponent implements OnInit {
  ListRooms: any[] = [];
  ListRoomTypes: any[] = [];

  FormRoom = this.fb.group({
    roomNumber: ["", Validators.required],
    roomStat: ["AV", Validators.required],
    roomTypeId: [0, Validators.required],
    pricePerNight: [0, Validators.required],
    maxCapacity: [0, Validators.required],
    connectedRoomId: [null],
  });

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRooms, {}).subscribe((res: any) => {
      this.ListRooms = res.Rooms;
    });

    this.http.post(URLConstant.GetAllRoomTypes, {}).subscribe((res: any) => {
      this.ListRoomTypes = res.RoomTypes;
    });
  }

  AddRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    const request = {
      requestDateTime: new Date(),
      rowVersion: "",
      roomNumber: this.FormRoom.value.roomNumber,
      roomStat: this.FormRoom.value.roomStat,
      roomTypeId: this.FormRoom.value.roomTypeId,
      pricePerNight: this.FormRoom.value.pricePerNight,
      maxCapacity: this.FormRoom.value.maxCapacity,
      connectedRoomId: this.FormRoom.value.connectedRoomId,
    };

    this.http.post(URLConstant.AddRooms, request).subscribe((res: any) => {
      this.router.navigate([NavigationConstant.ROOM_PAGING]);
    });
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING]);
  }
}
