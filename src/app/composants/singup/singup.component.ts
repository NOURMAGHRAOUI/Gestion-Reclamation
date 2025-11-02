import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-singup',
  templateUrl: './singup.component.html',
  styleUrls: ['./singup.component.css']
})
export class SingupComponent implements OnInit {
  singupForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder,private router:Router) {}

  ngOnInit(): void {
    this.singupForm = this.fb.group({
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      role: ['', ],
    });
    console.log("role;",this.fb.group);
    
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.singupForm.invalid) {
      return;
    }

    // Sauvegarder dans localStorage
    let users = JSON.parse(localStorage.getItem("users") || '[]');
    users.push(this.singupForm.value);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Inscription réussie !");
    this.singupForm.reset();
    this.submitted = false;
    this.router.navigate(['/login']);
    
  }
}
