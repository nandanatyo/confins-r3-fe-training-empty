import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { RoomForPagingObj } from 'app/shared/model/room/res-room-obj';
import { ResRoomTypeObj } from 'app/shared/model/room/res-room-type-obj';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-room-edit',
  templateUrl: './room-edit.component.html',
  styleUrls: ['./room-edit.component.css']
})
export class RoomEditComponent implements OnInit {
  ListRoomType: Array<ResRoomTypeObj> = new Array<ResRoomTypeObj>();
  ListFreeConnectedRoom: Array<RoomForPagingObj> = new Array<RoomForPagingObj>();
  RoomId = 0;
  
  FormRoom = this.fb.group(
      {
        RoomNumber: ['', Validators.required],
        RoomStat: ['', Validators.required],
        PricePerNight: [0, Validators.required],
        MaxCapacity: [0, Validators.required],
        RoomType: [0, Validators.required],
        ConnectedRoomId: [0, Validators.required],
      }
    )

  constructor(private fb: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private route: ActivatedRoute) { }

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

      this.route.queryParams.subscribe(params => {
      const roomNumber = params['Code'];

      if (roomNumber) {
        this.getRoomDetail(roomNumber);
      }
    })
  }

  getRoomDetail(roomNumber: string): void{
    this.http.post(URLConstant.GetRoomByCode, {code: roomNumber}).subscribe(
      (response: any) =>{
        this.RoomId = response.RoomId;
        this.FormRoom.patchValue({
          RoomNumber: response.RoomNumber,
          RoomStat: response.RoomStat,
          RoomTypeId: response.RoomTypeId,
          PricePerNight: response.PricePerNight,
          MaxCapacity: response.MaxCapacity,
          ConnectedRoomId: response.ConnectedRoomId,
        });
      }
    );
  }

  EditRoom(){
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }

    // console.log(this.FormRoom)
    const roomData = {
      RoomId: this.RoomId,
      RoomNumber: this.FormRoom.value.RoomNumber,
      PricePerNight: this.FormRoom.value.PricePerNight,
      MaxCapacity: this.FormRoom.value.MaxCapacity,
      RoomTypeId: this.FormRoom.value.RoomType,
      RoomStat: this.FormRoom.value.RoomStat,
      ConnectedRoomId: this.FormRoom.value.ConnectedRoomId,
    };

    this.http.post(URLConstant.EditRoom, roomData).subscribe(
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
