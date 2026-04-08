import { Injectable } from '@angular/core';
import { ReqAddOthTrxHObj } from 'app/shared/model/oth-trx/req-add-oth-trx-h-obj.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OthTrxService {

  private othTrxHSource = new BehaviorSubject<ReqAddOthTrxHObj>(new ReqAddOthTrxHObj());
  currentOthTrxH$ = this.othTrxHSource.asObservable();

  constructor() { }

  setOthTrxH(data: ReqAddOthTrxHObj){
    this.othTrxHSource.next(data);
  }

  getOthTrxH(): ReqAddOthTrxHObj{
    return this.othTrxHSource.value;
  }

  clear(){
    this.othTrxHSource.next(new ReqAddOthTrxHObj());
  }
}