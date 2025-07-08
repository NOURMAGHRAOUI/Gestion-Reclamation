import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tableau-reclamation',
  templateUrl: './tableau-reclamation.component.html',
  styleUrls: ['./tableau-reclamation.component.css']
})
export class TableauReclamationComponent implements OnInit {

  reclamation:any=[]
  constructor() { }

  ngOnInit(): void {

    this.getAllReclamation()
  }



getAllReclamation(){
  console.log("get all reclamation");
  
this.reclamation=JSON.parse(localStorage.getItem("reclamation")||'[]')
console.log(this.reclamation);

}


}
