import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/auth.service';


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
id:any;
title:string="Page d'accueil - Dépôt de Réclamation"
bouton="Envoyer la réclamation"


  constructor(private router:Router,private actRoute:ActivatedRoute , private authService:AuthService) { }
ngOnInit(){



  this.id=this.actRoute.snapshot.paramMap.get('id')

  console.log('id=',this.id);

  if (this.id !== null) {
    this.title="Page d'accueil - Modifier de Réclamation"
    this.bouton="Modifier la réclamation"

  this.getRecById()

  }


}
  confirmationMessage: string = '';

  
 addRec() {
  console.log("Ajout ou modification de réclamation...");
  let oldReclamations = JSON.parse(localStorage.getItem('reclamation') || '[]');

  if (this.id === null) {
    // ✅ Mode AJOUT
    let lastId = oldReclamations.length > 0
      ? Math.max(...oldReclamations.map((r: any) => r.id)) + 1
      : 1;

    const newReclamation = {
      id: lastId,
      ...this.reclamation
    };

    oldReclamations.push(newReclamation);
    this.confirmationMessage = 'Votre réclamation a été envoyée avec succès ✅';
  } else {
    // ✅ Mode MODIFICATION
    for (let i = 0; i < oldReclamations.length; i++) {
      if (oldReclamations[i].id === Number(this.id)) {
        oldReclamations[i] = { id: Number(this.id), ...this.reclamation };
        break;
      }
    }
    this.confirmationMessage = 'Votre réclamation a été modifiée avec succès ✏️';
  }

  localStorage.setItem('reclamation', JSON.stringify(oldReclamations));

  // Réinitialiser le formulaire
  this.reclamation = {
    nom: '',
    email: '',
    sujet: '',
    message: '',
    clientSTB: ''
  };

  alert(this.confirmationMessage);
  this.router.navigate(['/tableau-reclamation']);
}


getRecById() {
  
let rec = JSON.parse(localStorage.getItem("reclamation") || '[]');

  for (let i = 0; i < rec.length; i++) {
    if (rec[i].id === Number(this.id)) {
      console.log('Réclamation trouvée avec ID =', rec[i].id);
      this.reclamation = { ...rec[i] }; // Copier les données dans le formulaire
      break; // On peut sortir de la boucle après avoir trouvé
    }
  }


}

}
