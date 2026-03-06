import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ResRoomObj } from 'app/shared/model/room/ResRoomObj.model';
import { ResRoomTypesObj } from 'app/shared/model/room/ResRoomTypesObj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-room-add',
  templateUrl: './room-add.component.html',
  styleUrls: ['./room-add.component.css']
})
export class RoomAddComponent implements OnInit {
  ListRoomTypes: Array<ResRoomTypesObj> = new Array<ResRoomTypesObj>();
  ListRooms: Array<ResRoomObj> = new Array<ResRoomObj>();

  FormRoom = this.fb.group({
    RoomNumber: ['', Validators.required],
    RoomStat: ['', Validators.required],
    PricePerNight: [0, Validators.required],
    MaxCapacity: [0, Validators.required],
    ConnectedRoomId: ['', Validators.required],
    RoomTypeCode: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRoomTypes, {}).subscribe(
      (response: any) => {
        this.ListRoomTypes = response.ResRoomTypeList;
      }
    )
    this.http.post(URLConstant.GetAllRooms, {}).subscribe(
      (response: any) => {
        this.ListRooms = response.ResRoomList;
      }
    )
  }

  AddRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    const roomData =
    {
      RoomNumber: this.FormRoom.value.RoomNumber,
      RoomStat: this.FormRoom.value.RoomStat,
      PricePerNight: this.FormRoom.value.PricePerNight,
      MaxCapacity: this.FormRoom.value.MaxCapacity,
      ConnectedRoomId: Number(this.FormRoom.value.ConnectedRoomId) || 0,
      RoomTypeCode: this.FormRoom.value.RoomTypeCode
    };

    this.http.post(URLConstant.AddRoom, roomData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.ROOM_PAGING], {});
      }
    )
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }
}
