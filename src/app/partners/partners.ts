import { Component } from '@angular/core';

@Component({
  selector: 'app-partners',
  imports: [],
  templateUrl: './partners.html',
  styleUrl: './partners.css',
})
export class Partners {
  partners: any[] = [
    {company: 'Microsoft', trademark: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png', sponsorship: 'Platinum', website: 'https://www.microsoft.com/en-ph'},
    {company: 'Apple, Inc.', trademark: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCvh-j7HsTHJ8ZckknAoiZMx9VcFmsFkv72g&s', sponsorship: 'Gold', website: 'https://www.apple.com/ph/'},
    {company: 'Amazon', trademark: 'https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png', sponsorship: 'Silver', website: 'https://www.amazon.com/'},
    {company: 'Google, Inc.', trademark: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/250px-Google_Favicon_2025.svg.png', sponsorship: 'Bronze', website: 'https://www.google.com/'},
  ]
}
