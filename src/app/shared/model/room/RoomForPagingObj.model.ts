import { NumberValueAccessor } from "@angular/forms";

export class RoomForPagingObj {
    RoomId: number;
    RoomNumber: string;
    RoomStat: string;
    RoomTypeId: number;
    RoomTypeName: string;
    PricePerNight: number;
    MaxCapacity: number;
    ConnectedRoomId: number;

    constructor(){
        this.RoomId=0;
        this.RoomNumber="";
        this.RoomStat="";
        this.RoomTypeId=0;
        this.RoomTypeName="";
        this.PricePerNight=0;
        this.MaxCapacity=0;
        this.ConnectedRoomId=0;
    }
}