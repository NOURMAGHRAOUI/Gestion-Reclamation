import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeaderComponent } from './composants/header/header.component';
import { HomeComponent } from './composants/home/home.component';
import { TeamComponent } from './composants/team/team.component';
import { ContactComponent } from './composants/contact/contact.component';
import { ServicesComponent } from './composants/services/services.component';
import { AddReclamationComponent } from './composants/add-reclamation/add-reclamation.component';
import { TableauReclamationComponent } from './composants/tableau-reclamation/tableau-reclamation.component';
import { RecInfoComponent } from './composants/rec-info/rec-info.component';
// import { PortfolioComponent } from './composants/portfolio/portfolio.component';
import { SingupComponent } from './composants/singup/singup.component';
import { LoginComponent } from './composants/login/login.component';
import { BackofficeComponent } from './composants/backoffice/backoffice.component';
import { SidebarComponent } from './composants/sidebar/sidebar.component';
import { UersComponent } from './composants/uers/uers.component';
import { StatiquesComponent } from './composants/statiques/statiques.component';
import { DescComponent } from './composants/desc/desc.component';
import { DeconnectionComponent } from './composants/deconnection/deconnection.component';
import { TabAdminComponent } from './composants/tab-admin/tab-admin.component';



const routes: Routes = [

  {path:"header",component:HeaderComponent},
  {path:"",component:HomeComponent},
  {path:"team",component:TeamComponent},
  {path:"contact",component:ContactComponent},
  {path:"services",component:ServicesComponent},
  {path:"rec-info/:id",component:RecInfoComponent},
  {path:"add-reclamation",component:AddReclamationComponent},
  {path:"edit-reclamation/:id",component:AddReclamationComponent},
  {path:"tableau-reclamation",component:TableauReclamationComponent},
  {path:"tab-admin",component:TabAdminComponent},
  {path:"signup",component:SingupComponent},
  {path:"login",component:LoginComponent},
  {path:"backoffice",component:BackofficeComponent},
  {path:"sidebar",component:SidebarComponent},
  {path:"users",component:UersComponent},
  {path:"stat",component:StatiquesComponent},
  {path:"desc",component:DescComponent},
  {path:"deconnection",component:DeconnectionComponent},
 
 

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
