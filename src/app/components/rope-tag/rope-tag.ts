import { Component, input } from '@angular/core';

@Component({
  selector: 'app-rope-tag',
  imports: [],
  templateUrl: './rope-tag.html',
  styleUrl: './rope-tag.css'
})
export class RopeTagComponent {
  readonly label = input.required<string>();
}
