import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PipesDemoComponent } from './pipes-demo/pipes-demo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, PipesDemoComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'mid-project';
}
