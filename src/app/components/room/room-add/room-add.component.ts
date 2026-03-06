import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { URLConstant } from 'app/shared/constant/URLConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { ResRoomTypeObj } from 'app/shared/model/room/res-room-type.model';

@Component({
  selector: 'app-room-add',
  templateUrl: './room-add.component.html',
  styleUrls: ['./room-add.component.css']
})
export class RoomAddComponent implements OnInit {

  ListRoomType: Array<ResRoomTypeObj> = []
  ListRoom: any[] = []

  FormRoom = this.fb.group({

    RoomNumber: ['', Validators.required],
    PricePerNight: ['', Validators.required],
    MaxCapacity: ['', Validators.required],
    RoomTypeId: ['', Validators.required],
    RoomStat: ['', Validators.required],
    ConnectedRoomId: [null]

  })

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.GetAllRoomType()
    this.GetAllRoom()

  }

  GetAllRoomType() {
    this.http.post(URLConstant.GetAllRoomType, {}).subscribe(
      (res: any) => {
        this.ListRoomType = res.RoomTypes
      }
    )

  }

  GetAllRoom() {
    this.http.post(URLConstant.GetAllRoom, {}).subscribe(
      (res: any) => {
        this.ListRoom = res.Rooms || []
      }
    )

  }

  AddRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched()
      return
    }

    const roomData = {

      roomNumber: this.FormRoom.value.RoomNumber,
      roomStat: this.FormRoom.value.RoomStat,
      pricePerNight: this.FormRoom.value.PricePerNight,
      maxCapacity: this.FormRoom.value.MaxCapacity,
      roomTypeId: this.FormRoom.value.RoomTypeId,
      connectedRoomId: this.FormRoom.value.ConnectedRoomId

    }

    this.http.post(URLConstant.AddRoom, roomData).subscribe(
      res => {
        alert("Room added successfully")
        this.router.navigate([NavigationConstant.ROOM_PAGING])
      }
    )

  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING])
  }

}