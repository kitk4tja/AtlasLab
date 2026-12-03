import { QuizService } from '../../services/quiz.service';
import { CountryService } from '../../services/country.service';
import {
  Component,
  inject,
  ElementRef,
  viewChild,
  viewChildren,
  afterRenderEffect
} from '@angular/core';

@Component({
  selector: 'app-quiz',
  imports: [],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css'
})
export class Quiz {

  readonly quizService = inject(QuizService);
  readonly countryService = inject(CountryService);
  readonly answerButtons =
    viewChildren<ElementRef<HTMLButtonElement>>('answerButton');
  readonly restartButton =
    viewChild<ElementRef<HTMLButtonElement>>('restartButton');

  readonly quizCard =
    viewChild<ElementRef<HTMLDivElement>>('quizCard');

  private firstRender = true;

  constructor() {
    this.quizService.startQuiz();

    afterRenderEffect(() => {
      const buttons = this.answerButtons();
      const answered = this.quizService.answered();
      const finished = this.quizService.finished();
      const restartButton = this.restartButton();
      const quizCard = this.quizCard();

      if (finished && restartButton) {
        restartButton.nativeElement.focus();

      } else if (buttons.length > 0 && !answered) {

        if (this.firstRender) {
          this.firstRender = false;
          quizCard?.nativeElement.focus();
          return;
        }

        buttons[0].nativeElement.focus();
      }
    });
  }
}