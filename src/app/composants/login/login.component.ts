import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
    console.log("eyaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");
    
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    // Récupérer les utilisateurs enregistrés
    let users = JSON.parse(localStorage.getItem("users") || '[]');

    // Vérifier les identifiants
    let user = users.find((u: any) =>
      u.email === this.loginForm.value.email &&
      u.password === this.loginForm.value.password
    );

    if ((this.loginForm.value.email=="admin@admin")&& (this.loginForm.value.password=="admin")) {
      // alert("Connexion réussie !");
      // Naviguer vers tableau de réclamation
      this.router.navigate(['/backoffice']);
    } else {
      this.router.navigate(['/']);

      alert("Connexion réussie");
    }
    
  }
}
