import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: '', 
    component: DashboardComponent // Quando a rota for vazia, carrega o Dashboard
  },
  // Se quiser criar a tela de clientes depois, será algo assim:
  // { path: 'clientes', component: ClientesComponent }
];