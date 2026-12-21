import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Award {
  title: string;
  event: string;
  detail: string;
  badge: string;
  icon: string;
}

interface CulturalPillar {
  title: string;
  description: string;
  icon: string;
}

interface Partner {
  name: string;
  role: string;
}

@Component({
  selector: 'app-recognitions',
  imports: [RouterLink],
  templateUrl: './recognitions.html',
  styleUrl: './recognitions.css'
})
export class RecognitionsComponent {
  readonly awards: Award[] = [
    {
      badge: '1.er Lugar',
      title: 'Preparación en Competencia Regional',
      event: 'Concurso Catación Región',
      detail: 'Primer puesto compitiendo frente a tiendas de especialidad de Caldas, Risaralda, Quindío y Tolima.',
      icon: 'fa-trophy'
    },
    {
      badge: '1.er Puesto',
      title: 'Arte Latte (Categoría Amateur)',
      event: 'Feria Cafés Especiales de Fresno',
      detail: 'Reconocimiento a la técnica de vertido, textura de leche y presentación en taza.',
      icon: 'fa-mug-hot'
    },
    {
      badge: '1.er Lugar',
      title: 'Reto AeroPress (Categoría Semilleros)',
      event: 'Feria Cafés Especiales de Fresno',
      detail: 'Primer lugar en extracción filtrada con AeroPress + clasificación a semifinales en categoría profesional.',
      icon: 'fa-award'
    },
    {
      badge: '3.er Puesto',
      title: 'Arte Latte (Categoría Profesional)',
      event: 'Feria Cafés Especiales de Fresno',
      detail: 'Podio profesional frente a baristas de trayectoria regional.',
      icon: 'fa-medal'
    },
    {
      badge: 'Ganador',
      title: 'Show de Triangulación',
      event: 'Gobernación del Tolima',
      detail: 'Reconocimiento a la agudeza sensorial en catación a ciegas por Gabriel José Pineda (semillero de Coloquial).',
      icon: 'fa-star'
    },
    {
      badge: 'Nacional',
      title: 'Semifinalista en Catación y Campeón Regional AeroPress',
      event: 'Campeonato Nacional de Catación & Cafés de Colombia Expo',
      detail: 'Representación del Tolima en el stand oficial departamental en Corferias, compartiendo métodos filtrados y catación.',
      icon: 'fa-flag'
    }
  ];

  readonly culturalPillars: CulturalPillar[] = [
    {
      title: 'Semillero Juvenil de Barismo',
      description:
        'Impulsamos la formación de nuevas generaciones en catación y métodos filtrados, liderado por el joven barista Gabriel José Pineda (12 años).',
      icon: 'fa-seedling'
    },
    {
      title: 'Pioneros en Mariquita, Tolima',
      description:
        'Desde diciembre de 2022 abrimos la primera tienda de café de especialidad del municipio, acercando el grano de altura a locales y turistas.',
      icon: 'fa-map-pin'
    },
    {
      title: 'Educación Sin Tecnicismos',
      description:
        'Cultura cafetera cercana ("amor en estado líquido"): explicamos origen, tueste y extracciones en un lenguaje cotidiano y abierto.',
      icon: 'fa-comments'
    }
  ];

  readonly institutionalPartners: Partner[] = [
    { name: 'Gobernación del Tolima', role: 'Respaldo institucional y stand oficial en Corferias' },
    { name: 'Cafés de Colombia Expo', role: 'Vitrina nacional de café de especialidad' },
    { name: 'Feria Cafés Especiales de Fresno', role: 'Escenario regional de competencias' },
    { name: 'Coffee Media & Tolima Online', role: 'Difusión y cobertura periodística del proyecto' }
  ];
}
