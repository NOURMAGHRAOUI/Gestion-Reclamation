import { Component, OnInit } from '@angular/core';
import {Router } from '@angular/router';

@Component({
  selector: 'app-tableau-reclamation',
  templateUrl: './tableau-reclamation.component.html',
  styleUrls: ['./tableau-reclamation.component.css']
})
export class TableauReclamationComponent implements OnInit {

  reclamation: any[] = [];

  constructor(private router:Router) {}

  ngOnInit(): void {
    this.getAllReclamation();
  }

  getAllReclamation() {
    console.log("get all reclamation");
    this.reclamation = JSON.parse(localStorage.getItem("reclamation") || '[]');
    console.log(this.reclamation);
  }

  deleteReclamation(id: number) {
    window.alert("voulez vous supprimer cette réclamation !")
    // Supprimer la réclamation avec l'id donné
    this.reclamation = this.reclamation.filter(rec => rec.id !== id);
    // Mettre à jour le localStorage
    localStorage.setItem("reclamation", JSON.stringify(this.reclamation));
    console.log("Réclamation supprimée avec succès");
  }
  navigateTo(id:any){
      this.router.navigate(['/rec-info/'+id]);

  }
navige(id:any){
 this.router.navigate(['/edit-reclamation', id]);
}




}
