import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Curso } from '../../services/curso'; // Importamos la interfaz

@Component({
  selector: 'app-tarjeta-curso',
  standalone: true,
  templateUrl: './tarjeta-curso.html'
})
export class TarjetaCursoComponent {
  @Input() curso!: Curso; // Recibe datos del padre
  @Output() verDetalle = new EventEmitter<number>(); // Emite un evento al padre

  clicBoton() {
    this.verDetalle.emit(this.curso.id);
  }
}