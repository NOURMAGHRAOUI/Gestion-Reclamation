import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-deconnection',
  templateUrl: './deconnection.component.html',
  styleUrls: ['./deconnection.component.css']
})
export class DeconnectionComponent implements OnInit {

  constructor(private route:Router) { }

  ngOnInit(): void {
    this.route.navigate(['/login'])
  }

}
