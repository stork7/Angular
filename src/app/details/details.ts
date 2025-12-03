import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { PersonService } from '../personService';
import { Person } from '../person';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnDestroy {
  person: Person | null = null;
  private routeSub: Subscription;

  constructor(
    private route: ActivatedRoute,
    private personService: PersonService
  ) {
    this.routeSub = this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (idParam !== null) {
        const index = Number(idParam);
        const p = this.personService.getByIndex(index);
        this.person = p;
      } else {
        this.person = null;
      }
    });
  }

  ngOnDestroy(): void {
    this.routeSub.unsubscribe();
  }
}
