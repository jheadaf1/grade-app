import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-grade-calculator',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './grade-calculator.component.html',
  styleUrl: './grade-calculator.component.css'
})
export class GradeCalculatorComponent {

  studentName: string = "Jenssel Angelo Piluden";
  score: number = 75;

  gradeColor: string = "green";
  colSpan: number = 2;

  getStatus(): string {
    return this.score >= 60 ? "Passing" : "Failing";
  }

  getBackground(): string {
    if (this.score >= 90) return "linear-gradient(45deg, #00ffcc, #33ccff)";
    if (this.score >= 75) return "linear-gradient(45deg, #ffcc00, #ff66cc)";
    if (this.score >= 60) return "linear-gradient(45deg, #66ff66, #00cc99)";
    return "#ff4d4d";
  }

  getLetterGrade(): string {
    if (this.score >= 90) return "A";
    else if (this.score >= 80) return "B";
    else if (this.score >= 70) return "C";
    else if (this.score >= 60) return "D";
    else return "F";
  }

  onScoreInput(event: Event): void {
    this.score = +(event.target as HTMLInputElement).value;
  }

}
