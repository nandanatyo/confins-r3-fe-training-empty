import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { ResRoomTypeObj } from '../../../shared/model/room/ResRoomTypeObj.model';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
 
@Component({
  selector: 'app-room-edit',
  templateUrl: './room-edit.component.html',
  styleUrls: ['./room-edit.component.css']
})


export class RoomEditComponent implements OnInit {
  ListRoomTypes: Array<ResRoomTypeObj> = new Array<ResRoomTypeObj>();
  ListRoom: Array<ResRoomTypeObj> = new Array<ResRoomTypeObj>();
  
  FormRoom = this.fb.group({
    RoomNumber: ["", Validators.required],
    Price: [0, Validators.required],
    MaxCapacity: [0, Validators.required],
    RoomType: ["", Validators.required],
    RoomStat: ["", Validators.required],
    ConnectedRoom: [0],
    RoomId: [0]
  });
 
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private route: ActivatedRoute) { }
 
  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRoomType, {}).subscribe(
      (response: any)=>{
        this.ListRoomTypes=response.ListRoomTypeByIdObj;
      }
    );
 
    this.route.queryParams.subscribe(params => {
      const roomNumber = params['Code'];
 
      if (roomNumber) {
        this.getProductDetail(roomNumber);
      }
    });
  }
 
  getProductDetail(roomNumber: string): void {
    this.http.post(URLConstant.GetRoomByRoomNumber, { No: roomNumber }).subscribe(
      (response: any) => {
        this.FormRoom.patchValue({
          RoomNumber: response.RoomNumber,
          PricePerNight: response.Price,
          MaxCapacity: response.MaxCapacity,
          RoomTypeId: response.RoomType,
          RoomStat: response.RoomStat,
          ConnectedRoomId: response.ConnectedRoom,
        });
      });
  }
 
  EditRoom() {
    if (this.FormRoom.invalid) {
      this.FormRoom.markAllAsTouched();
      return;
    }
 
    const roomData = {
      RoomNumber: this.FormRoom.value.RoomNumber,
      PricePerNight: this.FormRoom.value.Price,
      MaxCapacity: this.FormRoom.value.MaxCapacity,
      RoomTypeId: this.FormRoom.value.RoomType,
      RoomStat: this.FormRoom.value.RoomStat,
      ConnectedRoomId: this.FormRoom.value.ConnectedRoom,
    };
 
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