import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-pages',
  templateUrl: './pages.component.html',
  styleUrls: ['./pages.component.css']
})
export class PagesComponent implements OnInit {
   correo: string;
  constructor(private route: ActivatedRoute) {
    this.correo = this.route.snapshot.paramMap.get('correo')?? '';
    console.log(this.correo);
  }


  ngOnInit(): void {
   
  }
  

}
