import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';


import { AccueilComponent } from './composants/accueil/accueil.component';
import { HeaderComponent } from './composants/header/header.component';
import { HomeComponent } from './composants/home/home.component';
import { ContactComponent } from './composants/contact/contact.component';
import { PortfolioComponent } from './composants/portfolio/portfolio.component';
import { TeamComponent } from './composants/team/team.component';
import { ServicesComponent } from './composants/services/services.component';
import { RouterModule } from '@angular/router';
import { AddReclamationComponent } from './composants/add-reclamation/add-reclamation.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FooterComponent } from './composants/footer/footer.component';
import { TableauReclamationComponent } from './composants/tableau-reclamation/tableau-reclamation.component';


@NgModule({
  declarations: [
    AppComponent,
    AccueilComponent,
    HeaderComponent,
    HomeComponent,
     ContactComponent,
      PortfolioComponent ,
      TeamComponent,
      ServicesComponent,
      AddReclamationComponent,
      FooterComponent,
      TableauReclamationComponent
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
