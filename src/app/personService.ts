import { Injectable } from '@angular/core';
import { Person } from './person';

const PERSONS_STORAGE_KEY = 'persons';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  constructor() {}

  private loadPersonsArray(): Person[] {
    const data = localStorage.getItem(PERSONS_STORAGE_KEY);
    if (!data) {
      return [];
    }

    try {
      const parsed = JSON.parse(data) as Person[];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error('Błąd parsowania danych z localStorage:', e);
      return [];
    }
  }

  private savePersonsArray(persons: Person[]): void {
    localStorage.setItem(PERSONS_STORAGE_KEY, JSON.stringify(persons));
  }

  getAll(): Person[] {
    return this.loadPersonsArray();
  }

  getByIndex(index: number): Person | null {
    const persons = this.loadPersonsArray();
    if (index < 0 || index >= persons.length) {
      return null;
    }
    return persons[index];
  }

  add(person: Person): void {
    const persons = this.loadPersonsArray();
    persons.push(person);
    this.savePersonsArray(persons);
  }

  removeByIndex(index: number): void {
    const persons = this.loadPersonsArray();
    if (index < 0 || index >= persons.length) {
      return;
    }
    persons.splice(index, 1);
    this.savePersonsArray(persons);
  }
}
