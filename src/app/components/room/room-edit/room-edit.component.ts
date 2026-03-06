import { Component, OnInit } from '@angular/core';
import { ResRoomTypesObj } from '../../../shared/model/room-type/ResRoomTypesObj';
import { ResConnectingRoomObj } from '../../../shared/connecting-room/ResConnectingRoomObj';
import { FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-room-edit',
  templateUrl: './room-edit.component.html',
  styleUrls: ['./room-edit.component.css']
})
export class RoomEditComponent implements OnInit {
  ListRoomTypes: Array<ResRoomTypesObj> = new Array<ResRoomTypesObj>();
  ListConnectingRooms: Array<ResConnectingRoomObj> = new Array<ResConnectingRoomObj>();
  FormRoom = this.fb.group(
    {
      RoomNumber: ['', Validators.required],
      RoomStat: ['', Validators.required], // Aku tambahin karena di backendnya HARUS ada ('AV'/'NA')
      Price: [0, Validators.required],
      MaxCapacity: [0, Validators.required],
      RoomType: ['', Validators.required],
      ConnectedRoomId: [null]
    }
  )
  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router
    , private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRoomTypes, {}).subscribe(
      ((response: any) => {
        this.ListRoomTypes = response.ListRoomTypeObj;
      })
    )
    this.route.queryParams.subscribe(params => {
      const roomNumber = params['Number'] || params['Number'];
      if (roomNumber) {
        this.getRoomDetails(roomNumber);
      }
    })
  }

  getRoomDetails(roomNumber: number): void {
    this.http.post(URLConstant.GetRoomByRoomNumber, { Number: roomNumber }).subscribe(
      (response: any) => {
        this.FormRoom.patchValue({
          RoomNumber: response.RoomNumber,
          RoomStat: response.RoomStat,
          Price: response.PricePerNight,
          MaxCapacity: response.MaxCapacity,
          RoomType: response.RoomTypeId,
          ConnectedRoomId: response.ConnectedRoomId
        })
        this.http.post(URLConstant.GetCurrentConnectedRoom, {
          Id: response.ConnectedRoomId
        }).subscribe((listRes: any) => {
          this.ListConnectingRooms = listRes.ListRoomObj.filter(
            (room: any) => room.RoomNumber !== response.RoomNumber
          );
          this.FormRoom.patchValue({
            ConnectedRoomId: response.ConnectedRoomId
          });
        });
      }
    )
  }

  EditRoom() {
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

    this.http.post(URLConstant.EditRoom, roomData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.ROOM_PAGING], {});
      }
    )
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }

}
