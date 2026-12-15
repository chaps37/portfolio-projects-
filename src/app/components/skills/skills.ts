import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.css',
  templateUrl: './skills.html',
})
export class Skills {
  groups = [
    {name: 'Front end', items: ['Angular', 'TypeScript', 'JavaScript', ' HTML', 'CSS']},
    {name: 'Back end and data,' , items: ['Java', 'Spring Boot', 'Node.js','Express', 'REST APIs', 'PHP', 'Python', 'SQL', ' MySQL', ' MariaDB' ]},
    {name: 'Tools', items: ['Git', 'Github', 'Linux']}
  ];
}
