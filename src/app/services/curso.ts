import { Injectable } from '@angular/core';

// Definimos cómo es un Curso
export interface Curso {
  id: number;
  titulo: string;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class CursoService {
  // Datos hardcodeados
  private cursos: Curso[] = [
    { id: 1, titulo: 'Angular Básico', descripcion: 'Aprende a usar componentes y rutas.' },
    { id: 2, titulo: 'TypeScript Avanzado', descripcion: 'Tipado estricto e interfaces.' },
    { id: 3, titulo: 'Desarrollo Web', descripcion: 'HTML, CSS y JavaScript.' }
  ];

  // Retorna toda la lista
  getCursos(): Curso[] { 
    return this.cursos; 
  }

  // Busca un curso por su ID
  getCursoById(id: number): Curso | undefined { 
    return this.cursos.find(c => c.id === id); 
  }
}