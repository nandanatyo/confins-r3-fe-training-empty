import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { ResRoomDetailObj } from "app/shared/model/response/room/res-room-detail-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-room-detail",
  templateUrl: "./room-detail.component.html",
  styleUrls: ["./room-detail.component.css"],
})
export class RoomDetailComponent implements OnInit {
  roomDetail: ResRoomDetailObj = new ResRoomDetailObj();

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const roomNumber = params["Number"];

      if (roomNumber) {
        this.GetRoomDetail(roomNumber);
      }
      else this.BackToPaging();
    });
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }

  GetRoomDetail(roomNumber: string){
    this.http.post(URLConstant.GetRoomDetail, {
      Number: roomNumber
    }).subscribe((res: any) => {
      this.roomDetail.RoomNumber = res.RoomNumber;
      this.roomDetail.RoomStat = res.RoomStat;
      this.roomDetail.MaxCapacity = res.MaxCapacity;
      this.roomDetail.RoomType = res.RoomType;
      this.roomDetail.Price = res.Price;
      this.roomDetail.ConnectedNumbers = res.ConnectedNumbers;
    });
  }
}
