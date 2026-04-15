import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CursoService, Curso } from '../../services/curso';

@Component({
  selector: 'app-detalle-curso',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-curso.html'
})
export class DetalleCursoComponent implements OnInit {
  cursoElegido: Curso | undefined;

  constructor(private route: ActivatedRoute, private cursoService: CursoService) {}

  ngOnInit() {
    // Sacamos el ID de la URL y lo convertimos a número
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.cursoElegido = this.cursoService.getCursoById(id);
  }
}