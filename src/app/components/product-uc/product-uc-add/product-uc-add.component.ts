import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-uc-add',
  templateUrl: './product-uc-add.component.html',
  styleUrls: ['./product-uc-add.component.css']
})
export class ProductUcAddComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

}
