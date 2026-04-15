import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CursoService, Curso } from '../../services/curso';
import { TarjetaCursoComponent } from '../tarjeta-curso/tarjeta-curso'; 

@Component({
  selector: 'app-lista-cursos',
  standalone: true,
  imports: [CommonModule, TarjetaCursoComponent],
  templateUrl: './lista-cursos.html'
})
export class ListaCursosComponent implements OnInit {
  misCursos: Curso[] = [];

  constructor(private cursoService: CursoService, private router: Router) {}

  ngOnInit() {
    // Pedimos los datos al iniciar el componente
    this.misCursos = this.cursoService.getCursos();
  }

  irAlDetalle(id: number) {
    // Navegamos a la ruta del detalle
    this.router.navigate(['/courses', id]);
  }
}