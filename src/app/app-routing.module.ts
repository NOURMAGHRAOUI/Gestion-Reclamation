import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeaderComponent } from './composants/header/header.component';
import { HomeComponent } from './composants/home/home.component';
import { TeamComponent } from './composants/team/team.component';
import { ContactComponent } from './composants/contact/contact.component';
import { ServicesComponent } from './composants/services/services.component';
import { AddReclamationComponent } from './composants/add-reclamation/add-reclamation.component';
import { TableauReclamationComponent } from './composants/tableau-reclamation/tableau-reclamation.component';


const routes: Routes = [

  {path:"header",component:HeaderComponent},
  {path:"",component:HomeComponent},
  {path:"team",component:TeamComponent},
  {path:"contact",component:ContactComponent},
  {path:"services",component:ServicesComponent},
  {path:"add-reclamation",component:AddReclamationComponent},
  {path:"tableau-reclamation",component:TableauReclamationComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
