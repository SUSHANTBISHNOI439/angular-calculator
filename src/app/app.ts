import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
 display: string = '';
 buttons: string[] = [
  '7', '8', '9', '/',
  '4', '5', '6', '*',
  '1', '2', '3', '-',
  '0', '.', '=', '+',
  'Clear'
   ];

calculator(value: string) {
  if (value === 'Clear') {
    this.display = '';
  } 
  else if (value === '=') {
   this.calculate()
  } 
  else {
    this.display += value;
  }
}
calculate() {
  const operators = ['+', '-', '*', '/'];

  for (let operator of operators) {
    if (this.display.includes(operator)) {
      const [num1, num2] = this.display.split(operator).map(Number);

      switch (operator) {
        case '+': this.display = (num1 + num2).toString(); break;
        case '-': this.display = (num1 - num2).toString(); break;
        case '*': this.display = (num1 * num2).toString(); break;
        case '/': this.display = (num1 / num2).toString(); break;
      }
    }
  }
}
}
