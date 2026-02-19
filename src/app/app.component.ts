import { Component } from '@angular/core';
import { GradeCalculatorComponent } from './grade-calculator/grade-calculator.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GradeCalculatorComponent],
  template: `<app-grade-calculator></app-grade-calculator>`
})
export class AppComponent {}
