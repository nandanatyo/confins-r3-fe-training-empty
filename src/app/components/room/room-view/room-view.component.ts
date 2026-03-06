import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { RoomForPagingObj } from '../../../shared/model/room/RoomForPagingObj.model';

@Component({
  selector: 'app-room-view',
  templateUrl: './room-view.component.html'
})
export class RoomViewComponent implements OnInit {
  roomObj: RoomForPagingObj = new RoomForPagingObj();

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const roomNumber = params['code'];
      this.http.post(URLConstant.GetRoomByRoomNumber, { code: roomNumber }).subscribe(
        (response: any) => {
          this.roomObj = response.RoomByRoomNumber;
        }
      );
    });
  }

  Back() {
    this.router.navigate([NavigationConstant.ROOM_PAGING]);
  }
}
