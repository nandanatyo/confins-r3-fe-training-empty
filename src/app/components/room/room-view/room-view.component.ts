import { Component, OnInit } from '@angular/core';
import { Validators, FormBuilder } from "@angular/forms";
import { HttpClient } from "@angular/common/http";
import { URLConstant } from 'app/shared/constant/URLConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-room-view',
  templateUrl: './room-view.component.html',
  styleUrls: ['./room-view.component.css']
})
export class RoomViewComponent implements OnInit {
    RoomId: number = 0;
    RoomNumber: string = "";
    RoomStat: string = "";
    RoomTypeId: number = 0;
    RoomTypeName: string = "";
    PricePerNight: number = 0;
    MaxCapacity: number = 0;
    ConnectedRoomId: number = 0;

  constructor(private fb: FormBuilder,
      private http: HttpClient,
      private router: Router,
      private route: ActivatedRoute ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params =>{
      this.RoomNumber = params['Code'];

      if(this.RoomNumber){
        this.getProductDetail();
      }
    });
  }

  getProductDetail(): void{
    this.http.post(URLConstant.GetRoomByRoomNumber, {No: this.RoomNumber}).subscribe(
      (response: any)=>{
        this.RoomNumber=response.RoomNumber;
        this.RoomTypeName=response.RoomTypeName;
        this.PricePerNight=response.PricePerNight;
        this.RoomStat=response.RoomStat;
        this.MaxCapacity=response.MaxCapacity;
        this.ConnectedRoomId=response.ConnectedRoom;
      });
  }

  // getParentCategory():void {
  //   this.http.post(URLConstant.GetCategoryByCategoryId, {Id : this.ParentId}).subscribe(
  //     (response: any) =>{
  //       this.ParentCategoryName=response.CategoryName;
  //     });
  // }

  BackToPaging():void{
    this.router.navigate([NavigationConstant.ROOM_PAGING]);
  }
}
