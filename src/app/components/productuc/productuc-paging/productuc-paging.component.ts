import { Component, OnInit } from '@angular/core';



import { Router } from '@angular/router';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';

@Component({

  selector: 'app-productuc-paging',

  templateUrl: './productuc-paging.component.html',

  styleUrls: ['./productuc-paging.component.css']

})

export class ProductUcPagingComponent implements OnInit {

  inputPagingObj: UcPagingObj = new UcPagingObj()

  constructor(private router: Router) { }

  ngOnInit(): void {

    this.inputPagingObj._url = "./assets/ucpaging/productuc/searchProductuc.json";

    this.inputPagingObj.pagingJson = "./assets/ucpaging/productuc/searchProductuc.json";

  }

  Add() {

  }

}

