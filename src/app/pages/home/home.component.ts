import { Component, AfterViewInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

declare var Swiper: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements AfterViewInit {

  constructor(private meta: Meta, private title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Pandit Ji Puja Service in Bangalore | Divya Pujan');

    this.meta.updateTag({
      name: 'description',
      content:
        'Book experienced North Indian Pandit Ji in Bangalore for Satyanarayan Puja, Griha Pravesh, Wedding & Vedic rituals.'
    });

    this.meta.updateTag({
      name: 'keywords',
      content:
        'Pandit Ji Bangalore, Satyanarayan Puja, Griha Pravesh, North Indian Pandit'
    });
  }

  ngAfterViewInit(): void {
    new Swiper('.swiper-container', {
      loop: true,
      slidesPerView: 3,
      autoplay: {
        delay: 2000,
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }
    });
  }
}
