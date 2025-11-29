import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  imports: [FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  // tekst wpisywany w polu formularza
  newItem: string = '';

  // lista elementów
  items: string[] = [];

  // dodanie elementu do listy
  addItem(): void {
    const value = this.newItem.trim();
    if (!value) {
      return;
    }

    this.items.push(value);
    this.newItem = '';
  }

  // usunięcie elementu po indeksie
  removeItem(index: number): void {
    this.items.splice(index, 1);
  }
}
