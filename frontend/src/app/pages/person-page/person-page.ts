import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { BehaviorSubject, Observable, catchError, finalize, of, switchMap } from 'rxjs';

import { PersonApiService } from '../../services/person-api.service';
import { Person } from '../../models/person';

// Angular Material
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-person-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,

    // Material
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatDividerModule,
  ],
  templateUrl: './person-page.html',
  styleUrls: ['./person-page.css'],
})
export class PersonPage {
  loading = false;
  errorMsg = '';
  editingId: number | null = null;

  form: FormGroup;

  displayedColumns: string[] = ['id', 'firstName', 'lastName', 'email', 'actions'];

  private reload$ = new BehaviorSubject<void>(undefined);
  persons$: Observable<Person[]> = this.reload$.pipe(
    switchMap(() => {
      this.loading = true;
      this.errorMsg = '';
      return this.api.getAll().pipe(
        catchError((e) => {
          this.errorMsg = this.prettyError(e);
          return of([] as Person[]);
        }),
        finalize(() => (this.loading = false))
      );
    })
  );

  constructor(
    private fb: FormBuilder,
    private api: PersonApiService,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(60)]],
      lastName: ['', [Validators.required, Validators.maxLength(60)]],
      email: ['', [Validators.email, Validators.maxLength(120)]],
      phone: ['', [Validators.maxLength(25)]],
      birthDate: [''],
    });
  }

  reload() {
    this.reload$.next();
    this.snack.open('Odświeżono listę', 'OK', { duration: 1500 });
  }

  startCreate() {
    this.editingId = null;
    this.form.reset();
  }

  startEdit(p: Person) {
    this.editingId = p.id ?? null;
    this.form.setValue({
      firstName: p.firstName ?? '',
      lastName: p.lastName ?? '',
      email: p.email ?? '',
      phone: p.phone ?? '',
      birthDate: p.birthDate ?? '',
    });
  }

  submit() {
    if (this.form.invalid) {
      this.snack.open('Popraw błędy w formularzu', 'OK', { duration: 2000 });
      return;
    }

    const payload: Person = this.form.getRawValue() as Person;

    this.loading = true;
    this.errorMsg = '';

    const req =
      this.editingId == null ? this.api.create(payload) : this.api.update(this.editingId, payload);

    req.pipe(finalize(() => (this.loading = false))).subscribe({
      next: () => {
        const msg = this.editingId == null ? 'Utworzono osobę' : 'Zapisano zmiany';
        this.snack.open(msg, 'OK', { duration: 1800 });

        this.startCreate();
        this.reload$.next();
      },
      error: (e) => {
        this.errorMsg = this.prettyError(e);
        this.snack.open(this.errorMsg, 'OK', { duration: 2500 });
      },
    });
  }

  remove(id?: number) {
    if (!id) return;

    this.loading = true;
    this.errorMsg = '';

    this.api
      .delete(id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: () => {
          this.snack.open('Usunięto osobę', 'OK', { duration: 1800 });
          this.reload$.next();
        },
        error: (e) => {
          this.errorMsg = this.prettyError(e);
          this.snack.open(this.errorMsg, 'OK', { duration: 2500 });
        },
      });
  }

  private prettyError(e: any): string {
    const status = e?.status;
    const msg = e?.error?.message || e?.message || 'Błąd';
    return status ? `[${status}] ${msg}` : msg;
  }
}
