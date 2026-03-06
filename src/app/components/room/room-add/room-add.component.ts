import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { Validators, FormBuilder } from "@angular/forms";
import { URLConstant } from "app/shared/constant/URLConstant";
import { ResRoomTypeObj} from "../../../shared/model/room/ResRoomTypeObj.model";
import { RoomForPagingObj } from "../../../shared/model/room/RoomForPagingObj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { Router } from "@angular/router";
 
@Component({
  selector: "app-room-add",
  templateUrl: "./room-add.component.html",
  styleUrls: ["./room-add.component.css"],
})
export class RoomAddComponent implements OnInit {
  ListRoomTypes: Array<ResRoomTypeObj> = new Array<ResRoomTypeObj>();
  ListRoom: Array<RoomForPagingObj> = new Array<RoomForPagingObj>();
  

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
    private http: HttpClient,
    private router: Router
  ) {}
 
  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRoomType, {}).subscribe(
      (response: any)=>{
        this.ListRoomTypes=response.ListRoomTypeByIdObj;
      }
    );
    
    this.http.post(URLConstant.GetAllRoom, {}).subscribe(
      (response: any)=>{
        this.ListRoom=response.ListRoomByRoomIdObj;
        this.ListRoom = this.ListRoom.filter(room => 
            room.ConnectedRoomId == null && 
            room.RoomStat === "AV");      
          }
    );

  }

  AddRoom(){
    if(this.FormRoom.invalid){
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

    this.http.post(URLConstant.AddRoom, roomData).subscribe(
      (response: any)=>{
        this.router.navigate([NavigationConstant.ROOM_PAGING], {});
      }
    )
    console.log("test submit");
  }
  
  BackToPaging(){
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});

  }
}
 