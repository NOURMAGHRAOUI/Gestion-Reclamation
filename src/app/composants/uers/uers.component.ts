import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-uers',
  templateUrl: './uers.component.html',
  styleUrls: ['./uers.component.css']
})
export class UersComponent implements OnInit {


  users: any[] = [];

  ngOnInit(): void {
    // Récupérer les utilisateurs du localStorage
    const data = localStorage.getItem('users');
    if (data) {
      this.users = JSON.parse(data);
    }
    
    
  }

  supprimerUser(index: number) {
    this.users.splice(index, 1);
    localStorage.setItem('users', JSON.stringify(this.users));
  }
}
