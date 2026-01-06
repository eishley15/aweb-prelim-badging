import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  countries: any[] = [
    {country_name: 'France', desc: 'The largest country in Western Europe, has long been a gateway between the noperen southern-regions.', topic: 'Architecture and Fine Arts', img: 'https://www.royalcaribbean.com/media-assets/pmc/content/dam/shore-x/paris-le-havre-leh/lh17-paris-sightseeing-without-lunch/stock-photo-skyline-of-paris-with-eiffel-tower-at-sunset-in-paris-france-eiffel-tower-is-one-of-the-most-752725282.jpg?w=1920'},
    {country_name: 'Seoul', desc: 'Korean Soul (formally Soul-t\'ukpyste, \'Special City of Sourr). city and capital of South * ** (Korea (the Republic of Korea).', topic: 'Humanities and Arts', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1xc-0KYTIrgazoNUbzCzJWvbKdhOW7SunDQ&s'},
    {country_name: 'San Francisco', desc: 'It is a cultural and financial centre of the western United States and one of the country\'s most cosmopolitian cities.', topic: 'Science and Technology', img: 'https://upload.wikimedia.org/wikipedia/commons/6/61/San_Francisco_from_the_Marin_Headlands_in_August_2022.jpg'},
    {country_name: 'Boston', desc: 'Best known for its famous boked beans, Femaby Park, The Boston in Marathon, and of course for the bar from Cheers', topic: 'Engineering and Tech', img: 'https://www.visittheusa.com/sites/default/files/styles/hero_l/public/images/hero_media_image/2024-09/968cd08b-b5f2-4e65-bca2-e19068c3842b.jpeg?h=2cb13a40&itok=6Z4ujq1z'}
  ]
}
