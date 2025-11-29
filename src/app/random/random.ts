import { Component, Input } from '@angular/core';
import { RandomService } from '../random';

@Component({
  selector: 'app-random',
  imports: [],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random {
  // Maksymalna wartość – będzie podawana z zewnątrz jako input
  @Input() max: number = 100;

  // Aktualnie wylosowana liczba
  current?: number;

  // Tekst komentarza
  message: string = '';

  // Kolor komentarza (zielony/czerwony)
  color: string = '';

  constructor(private randomService: RandomService) {}

  generate(): void {
    this.current = this.randomService.getRandom(this.max);
    const threshold = 0.5 * this.max;

    if (this.current <= threshold) {
      this.message = `Liczba ${this.current} jest mniejsza lub równa połowie maksimum (${threshold}).`;
      this.color = 'green';
    } else {
      this.message = `Liczba ${this.current} jest większa od połowy maksimum (${threshold}).`;
      this.color = 'red';
    }
  }
}
