import { Component, signal, inject } from '@angular/core';
import { CalculadoraService } from '../../services/calculadora';

@Component({
  selector: 'app-calculadora-page',
  standalone: true,
  imports: [],
  templateUrl: './calculadora-page.html',
  styleUrl: './calculadora-page.css',
})
export class CalculadoraPage {
  calculadora = inject(CalculadoraService);
}
