import { Component, OnInit } from '@angular/core';
import { ResRoomTypesObj } from '../../../shared/model/room-type/ResRoomTypesObj';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ResConnectingRoomObj } from '../../../shared/connecting-room/ResConnectingRoomObj';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-room-add',
  templateUrl: './room-add.component.html',
  styleUrls: ['./room-add.component.css']
})
export class RoomAddComponent implements OnInit {
  ListRoomTypes: Array<ResRoomTypesObj> = new Array<ResRoomTypesObj>();
  ListConnectingRooms: Array<ResConnectingRoomObj> = new Array<ResConnectingRoomObj>();
  FormRoom = this.fb.group(
    {
      RoomNumber: ['', Validators.required],
      RoomStat: ['', Validators.required], // Aku tambahin karena di backendnya HARUS ada ('AV'/'NA')
      Price: [0, Validators.required],
      MaxCapacity: [0, Validators.required],
      RoomType: ['', Validators.required],
      ConnectedRoomId: ['']
    }
  )

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRoomTypes, {}).subscribe(
      ((response: any) => {
        this.ListRoomTypes = response.ListRoomTypeObj;
      })
    )
    this.http.post(URLConstant.GetAvailableConnectingRooms, {}).subscribe(
      ((response: any) => {
        this.ListConnectingRooms = response.ListRoomObj;
      })
    )
  }

  AddRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    const roomData = {
      RoomNumber: this.FormRoom.value.RoomNumber,
      RoomStat: this.FormRoom.value.RoomStat,
      RoomTypeId: Number(this.FormRoom.value.RoomType),
      PricePerNight: this.FormRoom.value.Price,
      MaxCapacity: this.FormRoom.value.MaxCapacity,
      ConnectedRoomId: Number(this.FormRoom.value.ConnectedRoomId)
    }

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
