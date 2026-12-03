
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, shareReplay } from 'rxjs';

export interface Country {
  cca2: string;
  cca3: string;
  name: {
    common: string;
    official: string;
  };
  translations?: Record<string, {
    common: string;
    official: string;
  }>;
  capital?: string[];
  region: string;
  subregion?: string;
  area?: number;
  latlng?: [number, number];
  landlocked?: boolean;
  independent?: boolean;
  borders?: string[];
  currencies?: Record<string, {
    name: string;
    symbol?: string;
  }>;
  languages?: Record<string, string>;
  demonyms?: Record<string, {
    f: string;
    m: string;
  }>;
  tld?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private readonly http = inject(HttpClient);

  private readonly url =
    'https://cdn.jsdelivr.net/gh/mledoze/countries@master/dist/countries.json';

  private all$?: Observable<Country[]>;

  getAll(): Observable<Country[]> {
    if (!this.all$) {
      this.all$ = this.http.get<Country[]>(this.url).pipe(
        map(list => list.filter(country => country.independent)),
        shareReplay(1)
      );
    }

    return this.all$;
  }

  getByCode(code: string): Observable<Country | undefined> {
    return this.getAll().pipe(
      map(list =>
        list.find(country => country.cca3 === code.toUpperCase())
      )
    );
  }

  germanName(country: Country): string {
    return country.translations?.['deu']?.common
      ?? country.name.common;
  }

  germanCapital(country: Country): string {
    const translations: Record<string, string> = {
      'Vienna': 'Wien',
      'Rome': 'Rom',
      'Warsaw': 'Warschau',
      'Prague': 'Prag',
      'Athens': 'Athen',
      'Copenhagen': 'Kopenhagen',
      'Brussels': 'Brüssel',
      'Lisbon': 'Lissabon',
      'Moscow': 'Moskau',
      'Beijing': 'Peking',
      'Tokyo': 'Tokio',
      'Seoul': 'Seoul',
      'Cairo': 'Kairo',
      'New Delhi': 'Neu-Delhi',
      'The Hague': 'Den Haag'
    };

    return (country.capital ?? [])
      .map(capital => translations[capital] ?? capital)
      .join(', ');
  }

  flagUrl(country: Country, width = 320): string {
    return `https://flagcdn.com/w${width}/${country.cca2.toLowerCase()}.png`;
  }

  flagSvgUrl(country: Country): string {
    return `https://flagcdn.com/${country.cca2.toLowerCase()}.svg`;
  }
}
