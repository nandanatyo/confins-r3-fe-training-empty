export class ResRoomObj {
    RoomId: number;
    RoomNumber: string;
    RoomStat: string;
    RoomType: string;
    PricePerNight: number;
    MaxCapacity: number;
    ConnectedRoomId?: number;

    constructor(){
        this.RoomId = 0;
        this.RoomNumber = "";
        this.RoomStat = "NA";
        this.RoomType = "";
        this.PricePerNight = 0;
        this.MaxCapacity = 0;
        this.ConnectedRoomId = 0;
    }
}