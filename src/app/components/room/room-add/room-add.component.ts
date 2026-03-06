import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { RoomForPagingObj } from 'app/shared/model/room/res-room-obj';
import { ResRoomTypeObj } from 'app/shared/model/room/res-room-type-obj';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { response } from 'express';

@Component({
  selector: 'app-room-add',
  templateUrl: './room-add.component.html',
  styleUrls: ['./room-add.component.css']
})
export class RoomAddComponent implements OnInit {
  ListRoomType: Array<ResRoomTypeObj> = new Array<ResRoomTypeObj>();
  ListFreeConnectedRoom: Array<RoomForPagingObj> = new Array<RoomForPagingObj>();

  FormRoom = this.fb.group(
    {
      RoomNumber: ['', Validators.required],
      PricePerNight: [0, Validators.required],
      MaxCapacity: [0, Validators.required],
      RoomType: [0, Validators.required],
      ConnectedRoomId: [0, Validators.required],
    }
  )

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRoomType, {}).subscribe(
      (response: any) => {
        this.ListRoomType = response.RoomTypeList
      }
    )
    this.http.post(URLConstant.GetFreeConnectedRoom, {}).subscribe(
      (response: any) => {
        this.ListFreeConnectedRoom = response.RoomList
      }
    )
  }

  AddRoom(){
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    const roomData = {
      RoomNumber: this.FormRoom.value.RoomNumber,
      PricePerNight: this.FormRoom.value.PricePerNight,
      MaxCapacity: this.FormRoom.value.MaxCapacity,
      RoomTypeId: this.FormRoom.value.RoomType,
      RoomStat: 'AV',
      ConnectedRoomId: this.FormRoom.value.ConnectedRoomId,
    };

    this.http.post(URLConstant.AddRoom, roomData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.ROOM_PAGING], {});
      }
    )
  }

  BackToPaging() {
    this.router.navigate(
      [NavigationConstant.ROOM_PAGING], {}
    );
  }

}
