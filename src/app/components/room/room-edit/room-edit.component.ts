import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';

interface RoomType {
  RoomTypeId: number;
  RoomTypeCode: string;
  RoomTypeName: string;
  IsActive: string;
}

interface RoomOption {
  RoomId: number;
  RoomNumber: string;
}

interface EditRoomRequest {
  roomId: number;
  roomNumber: string;
  roomStat: string;
  roomTypeId: number;
  pricePerNight: number;
  maxCapacity: number;
  connectedRoomId: number;
}

@Component({
  selector: 'app-room-edit',
  templateUrl: './room-edit.component.html',
  styleUrls: ['./room-edit.component.css']
})
export class RoomEditComponent implements OnInit {

  RoomForm = {
    roomId: 0,
    roomNumber: '',
    roomStat: '',
    roomTypeId: 0,
    pricePerNight: 0,
    maxCapacity: 0,
    connectedRoomId: 0
  };

  RoomTypes: RoomType[] = [];
  RoomList: RoomOption[] = [];
  IsLoading: boolean = false;
  IsSaving: boolean = false;
  ErrorMessage: string = '';

  FormErrors = {
    roomNumber: '',
    roomTypeId: '',
    pricePerNight: '',
    maxCapacity: ''
  };

  constructor(
    private http: HttpClient,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe(params => {
      if (params['Id']) {
        this.RoomForm.roomId = params['Id'];
        this.LoadRoomTypes();
        this.LoadRoomList();
        this.LoadRoomDetail();
      }
    });
  }

  LoadRoomTypes(): void {
    this.IsLoading = true;
    this.http.post(URLConstant.GetAllRoomType, {}).subscribe(
      (response: any) => {
        this.RoomTypes = response.RoomTypeList || [];
        this.IsLoading = false;
      },
      (error) => {
        console.error('Error loading room types:', error);
        this.IsLoading = false;
      }
    );
  }

  LoadRoomList(): void {
    this.http.post(URLConstant.GetAllListRoom, {}).subscribe(
      (response: any) => {
        this.RoomList = (response.RoomList || []).filter((room: any) => room.RoomId !== this.RoomForm.roomId);
      },
      (error) => {
        console.error('Error loading room list:', error);
      }
    );
  }

  LoadRoomDetail(): void {
    this.http.post(URLConstant.GetRoomByRoomId, { id: this.RoomForm.roomId }).subscribe(
      (response: any) => {
        this.RoomForm = {
          roomId: response.RoomId,
          roomNumber: response.RoomNumber,
          roomStat: response.RoomStat,
          roomTypeId: response.RoomType.RoomTypeId,
          pricePerNight: response.PricePerNight,
          maxCapacity: response.MaxCapacity,
          connectedRoomId: response.ConnectedRoomId || 0
        };
        this.IsLoading = false;
      },
      (error) => {
        console.error('Error loading room detail:', error);
        this.IsLoading = false;
        this.ErrorMessage = 'Failed to load room details';
      }
    );
  }

  ValidateForm(): boolean {
    this.FormErrors = {
      roomNumber: '',
      roomTypeId: '',
      pricePerNight: '',
      maxCapacity: ''
    };

    let isValid = true;

    if (!this.RoomForm.roomNumber || this.RoomForm.roomNumber.trim() === '') {
      this.FormErrors.roomNumber = 'Room number is required';
      isValid = false;
    }

    if (!this.RoomForm.roomTypeId || this.RoomForm.roomTypeId === 0) {
      this.FormErrors.roomTypeId = 'Room type is required';
      isValid = false;
    }

    if (!this.RoomForm.pricePerNight || this.RoomForm.pricePerNight <= 0) {
      this.FormErrors.pricePerNight = 'Price must be greater than 0';
      isValid = false;
    }

    if (!this.RoomForm.maxCapacity || this.RoomForm.maxCapacity <= 0) {
      this.FormErrors.maxCapacity = 'Capacity must be greater than 0';
      isValid = false;
    }

    return isValid;
  }

  UpdateRoom(): void {
    if (!this.ValidateForm()) {
      this.ErrorMessage = 'Please fill all mandatory fields correctly';
      return;
    }

    this.IsSaving = true;
    this.ErrorMessage = '';

    const request: EditRoomRequest = {
      roomId: this.RoomForm.roomId,
      roomNumber: this.RoomForm.roomNumber,
      roomStat: this.RoomForm.roomStat,
      roomTypeId: this.RoomForm.roomTypeId,
      pricePerNight: this.RoomForm.pricePerNight,
      maxCapacity: this.RoomForm.maxCapacity,
      connectedRoomId: this.RoomForm.connectedRoomId || 0
    };

    this.http.post(URLConstant.EditRoom, request).subscribe(
      (response: any) => {
        console.log('Room updated successfully:', response);
        this.IsSaving = false;
        this.BackToList();
      },
      (error) => {
        console.error('Error updating room:', error);
        this.IsSaving = false;
        this.ErrorMessage = error.error?.message || 'Failed to update room. Please try again.';
      }
    );
  }

  BackToList(): void {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }

}
