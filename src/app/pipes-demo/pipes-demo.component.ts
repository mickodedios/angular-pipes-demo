import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pipes-demo.component.html',
  styleUrls: ['./pipes-demo.component.css']
})
export class PipesDemoComponent {

  // Date Pipe
  presentDate = new Date();

  // Async Pipe
  time$: Observable<Date> = interval(1000).pipe(
    map(() => new Date())
  );

  // Currency Pipe
  price = 1234.56;

  // Slice Pipe
  fruits = ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes'];

  // Decimal Pipe
  decimalValue = 12.34567;

  // Percent Pipe
  percentage = 0.85;

  // Uppercase Pipe
  username = 'angular pipes demo';

  // JSON Pipe
  userObject = {
    name: 'Micko',
    age: 20,
    role: 'Student'
  };

  // Lowercase Pipe
  lowerText = 'ANGULAR PIPES ARE AWESOME';

  // Titlecase Pipe
  titleText = 'angular pipes demo activity';

  // KeyValue Pipe
  studentInfo = {
    course: 'Angular',
    semester: 'Midterm',
    year: 2026
  };
}
