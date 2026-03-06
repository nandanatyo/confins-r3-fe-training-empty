import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { URLConstant } from 'app/shared/constant/URLConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { ResRoomTypeObj } from 'app/shared/model/room/res-room-type.model';

@Component({
  selector: 'app-room-edit',
  templateUrl: './room-edit.component.html',
  styleUrls: ['./room-edit.component.css']
})
export class RoomEditComponent implements OnInit {

  ListRoomType: Array<ResRoomTypeObj> = []
  ListRoom: any[] = []

  FormRoom = this.fb.group({

    RoomId: [0],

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
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {

    this.GetAllRoomType()
    this.GetAllRoom()

    this.route.queryParams.subscribe(params => {

      const id = params['id']

      if (id) {
        this.getRoomDetail(id)
      }

    })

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

  getRoomDetail(id: number) {

    this.http.post(URLConstant.GetRoomById, { Id: id }).subscribe(
      (res: any) => {

        this.FormRoom.patchValue({

          RoomId: res.RoomId,
          RoomNumber: res.RoomNumber,
          PricePerNight: res.PricePerNight,
          MaxCapacity: res.MaxCapacity,
          RoomTypeId: res.RoomTypeId,
          RoomStat: res.RoomStat,
          ConnectedRoomId: res.ConnectedRoomId

        })

      })

  }

  EditRoom() {

    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched()
      return
    }

    const payload = {

      requestDateTime: new Date(),
      rowVersion: "",

      roomId: this.FormRoom.value.RoomId,
      roomNumber: this.FormRoom.value.RoomNumber,
      roomStat: this.FormRoom.value.RoomStat,
      roomTypeId: this.FormRoom.value.RoomTypeId,
      pricePerNight: this.FormRoom.value.PricePerNight,
      maxCapacity: this.FormRoom.value.MaxCapacity,
      connectedRoomId: this.FormRoom.value.ConnectedRoomId

    }

    this.http.post(URLConstant.EditRoom, payload).subscribe(
      res => {

        alert("Room updated successfully")

        this.router.navigate([NavigationConstant.ROOM_PAGING])

      }
    )

  }

  BackToPaging() {

    this.router.navigate([NavigationConstant.ROOM_PAGING])

  }

}