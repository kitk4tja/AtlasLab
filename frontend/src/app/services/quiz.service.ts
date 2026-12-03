import { inject, Service, signal } from '@angular/core';
import { Country, CountryService } from './country.service';
import { FLAG_DESCRIPTIONS } from '../data/flag-descriptions';

@Service()
export class QuizService {

    private readonly countryService = inject(CountryService);

    readonly countries = signal<Country[]>([]);
    readonly currentCountry = signal<Country | null>(null);
    readonly options = signal<Country[]>([]);

    readonly loading = signal(false);
    readonly error = signal('');

    readonly answered = signal(false);
    readonly isCorrect = signal<boolean | null>(null);

    readonly selectedCountry = signal<Country | null>(null);

    readonly score = signal(0);
    readonly streak = signal(0);

    readonly questionNumber = signal(0);
    readonly totalQuestions = 10;

    private usedCountries: string[] = [];

    readonly finished = signal(false);

    readonly flagLoading = signal(true);

    loadCountries(): void {
        this.loading.set(true);
        this.error.set('');

        this.countryService.getAll().subscribe({
            next: countries => {
                this.countries.set(countries);
                this.loading.set(false);
                this.generateQuestion();
            },
            error: () => {
                this.error.set('Die Länder konnten nicht geladen werden.');
                this.loading.set(false);
            }
        });
    }

    // Select random country
    private generateQuestion(): void {
        const countries = this.countries();

        const availableCountries = countries.filter(
            country => !this.usedCountries.includes(country.cca3)
        );

        if (countries.length < 4 || availableCountries.length === 0) {
            this.error.set('Nicht genügend Länder verfügbar.');
            return;
        }

        const randomIndex = Math.floor(
            Math.random() * availableCountries.length
        );

        const correctCountry = availableCountries[randomIndex];

        this.usedCountries.push(correctCountry.cca3);

        this.flagLoading.set(true);

        this.currentCountry.set(correctCountry);

        this.generateOptions(correctCountry);

        this.answered.set(false);
        this.isCorrect.set(null);
        this.selectedCountry.set(null);

        this.questionNumber.update(value => value + 1);
    }

    // Generate four different answer options
    private generateOptions(correctCountry: Country): void {
        const wrongCountries = this.countries().filter(
            country => country.cca3 !== correctCountry.cca3
        );

        const options: Country[] = [];

        while (options.length < 3 && wrongCountries.length > 0) {
            const randomIndex = Math.floor(
                Math.random() * wrongCountries.length
            );

            options.push(wrongCountries[randomIndex]);

            wrongCountries.splice(randomIndex, 1);
        }

        // Insert correct answer at a random position
        const randomPosition = Math.floor(Math.random() * 4);

        options.splice(randomPosition, 0, correctCountry);

        this.options.set(options);
    }

    // Check selected answer
    checkAnswer(selectedCountry: Country): void {
        const correctCountry = this.currentCountry();

        if (this.answered() || !correctCountry) {
            return;
        }

        const correct = selectedCountry.cca3 === correctCountry.cca3;

        this.selectedCountry.set(selectedCountry);
        this.isCorrect.set(correct);
        this.answered.set(true);

        // Update score and streak
        if (correct) {
            this.score.update(value => value + 1);
            this.streak.update(value => value + 1);
        } else {
            this.streak.set(0);
        }
    }

    // Go to the next question
    nextQuestion(): void {
        if (!this.answered() || this.finished()) {
            return;
        }

        if (this.questionNumber() >= this.totalQuestions) {
            this.finished.set(true);
            return;
        }

        this.generateQuestion();
    }

    // Start a new quiz
    startQuiz(): void {
        this.score.set(0);
        this.streak.set(0);
        this.questionNumber.set(0);

        this.finished.set(false);
        this.answered.set(false);
        this.isCorrect.set(null);

        this.currentCountry.set(null);
        this.selectedCountry.set(null);
        this.options.set([]);

        this.usedCountries = [];

        this.loadCountries();
    }

    getFlagDescription(country: Country): string {
        return FLAG_DESCRIPTIONS[country.cca3]
            ?? 'Zu erratende Nationalflagge. Keine Beschreibung verfügbar.';
    }
}