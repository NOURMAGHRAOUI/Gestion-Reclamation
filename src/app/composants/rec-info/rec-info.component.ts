import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-rec-info',
  templateUrl: './rec-info.component.html',
  styleUrls: ['./rec-info.component.css']
})
export class RecInfoComponent implements OnInit {

  reclamation: any;
id:any;
  constructor(private activatedRoute: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {

    this.id=this.activatedRoute.snapshot.paramMap.get("id")
    this.getRecById()
  }

  retour() {
    this.router.navigate(['/tableau-reclamation']);
  }
  getRecById(){
    let reclamation=JSON.parse(localStorage.getItem("reclamation")|| '[]')
    for (let i = 0; i < reclamation.length; i++) {
      if(reclamation[i].id == this.id){

        console.log(this.id);
        this.reclamation=reclamation[i]
      }
      
    }
  }
}
