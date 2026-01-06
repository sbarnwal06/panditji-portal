import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html'
})
export class AboutComponent implements OnInit {

  constructor(private meta: Meta, private title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('North Indian Pandit Ji in Bangalore | Diwakar Panditji');

    this.meta.updateTag({
      name: 'description',
      content: 'Find an experienced North Indian Pandit Ji in Bangalore for puja, wedding & Vedic rituals.'
    });

    this.meta.updateTag({
      name: 'keywords',
      content: 'North Indian Pandit, Bangalore Pandit, Griha Pravesh, Satyanarayan Puja'
    });
  }
}
