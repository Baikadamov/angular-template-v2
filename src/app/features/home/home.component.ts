import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  standalone: false,
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  features = [
    {
      icon: 'M13 10V3L4 14h7v7l9-11h-7z',
      title: 'Fast Development',
      description: 'Build modern UIs quickly with utility-first CSS classes and Angular components.'
    },
    {
      icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
      title: 'Customizable',
      description: 'Easily customize your design system with CSS variables and Tailwind configuration.'
    },
    {
      icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
      title: 'Responsive',
      description: 'Mobile-first responsive design that works seamlessly across all devices.'
    }
  ];
}
