
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Country, CountryService } from '../../services/country.service';

@Component({
  selector: 'app-wiki',
  standalone: true,
  templateUrl: './wiki.html',
  styleUrl: './wiki.css'
})
export class Wiki implements OnInit {

  public readonly countryService = inject(CountryService);

  readonly countries = signal<Country[]>([]);
  readonly searchTerm = signal('');
  readonly selectedRegion = signal('Alle');
  readonly selectedCountry = signal<Country | null>(null);

  readonly loading = signal(false);
  readonly error = signal('');

  readonly regions = [
    'Alle',
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania'
  ];

  private previousFocus: HTMLElement | null = null;

  private readonly focusableSelector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  readonly filteredCountries = computed(() => {
    const search = this.searchTerm().toLowerCase().trim();
    const region = this.selectedRegion();

    return this.countries()
      .filter(country => {
        const name = this.countryService
          .germanName(country)
          .toLowerCase();

        const capital = this.countryService
          .germanCapital(country)
          .toLowerCase();

        const matchesSearch =
          name.includes(search) ||
          country.name.common.toLowerCase().includes(search) ||
          capital.includes(search);

        const matchesRegion =
          region === 'Alle' || country.region === region;

        return matchesSearch && matchesRegion;
      })
      .sort((a, b) =>
        this.countryService.germanName(a).localeCompare(
          this.countryService.germanName(b),
          'de'
        )
      );
  });

  ngOnInit(): void {
    this.loadCountries();
  }

  loadCountries(): void {
    this.loading.set(true);
    this.error.set('');

    this.countryService.getAll().subscribe({
      next: countries => {
        this.countries.set(countries);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Die Länder konnten nicht geladen werden.');
        this.loading.set(false);
      }
    });
  }

  openDetails(country: Country, event: MouseEvent): void {
    this.previousFocus = event.currentTarget as HTMLElement;
    this.selectedCountry.set(country);

    setTimeout(() => {
      const dialog = document.getElementById('country-details');

      dialog?.focus();
    });
  }

  handleDialogKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.clearSelection();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const dialog = document.getElementById('country-details');

    if (!dialog) {
      return;
    }

    const focusableElements = Array.from(
      dialog.querySelectorAll<HTMLElement>(this.focusableSelector)
    ).filter(element =>
      !element.hasAttribute('disabled') &&
      element.getClientRects().length > 0
    );

    if (focusableElements.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && (
      document.activeElement === first ||
      document.activeElement === dialog
    )) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === last
    ) {
      event.preventDefault();
      first.focus();
    }
  }

  clearSelection(): void {
    this.selectedCountry.set(null);

    setTimeout(() => {
      this.previousFocus?.focus();
      this.previousFocus = null;
    });
  }

  flagUrl(country: Country): string {
    return this.countryService.flagUrl(country);
  }

  getCurrencies(country: Country): string {
    return Object.values(country.currencies ?? {})
      .map(currency =>
        `${currency.name} (${currency.symbol ?? 'kein Symbol'})`
      )
      .join(', ') || 'Keine Angabe';
  }

  getLanguages(country: Country): string {
    return Object.values(country.languages ?? {}).join(', ')
      || 'Keine Angabe';
  }

  getBorders(country: Country): string {
    return country.borders?.join(', ') || 'Keine Nachbarländer';
  }
}
