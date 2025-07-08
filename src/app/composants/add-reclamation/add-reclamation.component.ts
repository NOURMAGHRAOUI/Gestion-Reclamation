import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-add-reclamation',
  templateUrl: './add-reclamation.component.html',
  styleUrls: ['./add-reclamation.component.css']
})
export class AddReclamationComponent {
  reclamation: any = {
    nom: '',
    email: '',
    sujet: '',
    message: '',
    clientSTB: ''
  };
  constructor(private router:Router) { }

  confirmationMessage: string = '';

  addRec() {
    console.log("adddddddddd reclamation");
    console.log(this.reclamation);
    
    const oldReclamations = JSON.parse(localStorage.getItem('reclamation') || '[]');
    oldReclamations.push(this.reclamation);
    localStorage.setItem('reclamation', JSON.stringify(oldReclamations));

    this.confirmationMessage = 'Votre réclamation a été envoyée avec succès ✅';

    // Vider le formulaire
    this.reclamation = {
      nom: '',
      email: '',
      sujet: '',
      message: '',
      clientSTB: ''
    };
    // this.router.navigate(['/tableau-reclamation'])
    alert('Votre réclamation a été envoyée avec succès')
  }
}
