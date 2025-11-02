import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

type Statut = 'En attente' | 'En cours' | 'Résolu';

@Component({
  selector: 'app-backoffice',
  templateUrl: './backoffice.component.html',
  styleUrls: ['./backoffice.component.css']
})
export class BackofficeComponent implements OnInit {
  // Données
  allReclamations: any[] = [];
  rows: any[] = [];

  // UI state
  filtre: 'Tous' | Statut = 'Tous';
  search = '';
  showDetails = false;
  selected: any = null;

  // badges
  statutOptions: Statut[] = ['En attente', 'En cours', 'Résolu'];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadData();
    this.applyFilters();
  }

  // ---- Data helpers
  loadData(): void {
    const ls = JSON.parse(localStorage.getItem('reclamation') || '[]');

    // Sécuriser des champs attendus + statut par défaut
    this.allReclamations = ls.map((r: any, i: number) => ({
      id: r.id ?? i + 1,
      nom: r.nom ?? '',
      email: r.email ?? '',
      sujet: r.sujet ?? '',
      message: r.message ?? '',
      clientSTB: r.clientSTB ?? '',
      statut: (r.statut as Statut) ?? 'En attente',
    }));
    this.persist();
  }

  persist(): void {
    localStorage.setItem('reclamation', JSON.stringify(this.allReclamations));
  }

  // ---- Filtrage + recherche
  applyFilters(): void {
    const q = this.search.trim().toLowerCase();

    this.rows = this.allReclamations
      .filter(r => (this.filtre === 'Tous' ? true : r.statut === this.filtre))
      .filter(r =>
        !q
          ? true
          : [r.id, r.nom, r.email, r.sujet, r.clientSTB, r.statut]
              .join(' ')
              .toLowerCase()
              .includes(q)
      );
  }

  setFiltre(f: 'Tous' | Statut): void {
    this.filtre = f;
    this.applyFilters();
  }

  // ---- Actions
  changeStatut(rec: any, newStatut: Statut): void {
    rec.statut = newStatut;
    const idx = this.allReclamations.findIndex(r => r.id === rec.id);
    if (idx > -1) this.allReclamations[idx].statut = newStatut;
    this.persist();
    this.applyFilters();
  }

  openDetails(rec: any): void {
    this.selected = rec;
    this.showDetails = true;
  }

  closeDetails(): void {
    this.showDetails = false;
    this.selected = null;
  }

  // ---- Auth
  logout(): void {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }

  // Badge helper css
  badgeClass(statut: Statut): string {
    switch (statut) {
      case 'En attente': return 'badge badge-warn';
      case 'En cours':  return 'badge badge-info';
      case 'Résolu':    return 'badge badge-success';
      default:          return 'badge';
    }
  }
}
