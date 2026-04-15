import { Routes } from '@angular/router';
import { ListaCursosComponent } from './components/lista-cursos/lista-cursos';
import { DetalleCursoComponent } from './components/detalle-curso/detalle-curso';

export const routes: Routes = [
  { path: 'courses', component: ListaCursosComponent },
  { path: 'courses/:id', component: DetalleCursoComponent },
  { path: '', redirectTo: 'courses', pathMatch: 'full' }
];