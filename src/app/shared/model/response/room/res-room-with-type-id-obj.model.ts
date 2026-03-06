export class ResRoomWithTypeIdObj {
    RoomId: number;
    RoomNumber: string;
    RoomStat: string;
    RoomTypeId: number;
    PricePerNight: number;
    MaxCapacity: number;
    ConnectedRoomId?: number;

    constructor(){
        this.RoomId = 0;
        this.RoomNumber = "";
        this.RoomStat = "NA";
        this.RoomTypeId = 0;
        this.PricePerNight = 0;
        this.MaxCapacity = 0;
        this.ConnectedRoomId = 0;
    }
}