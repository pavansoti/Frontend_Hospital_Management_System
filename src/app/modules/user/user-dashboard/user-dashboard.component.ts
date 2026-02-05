import { Component } from '@angular/core';
import { ImageService } from 'src/app/services/image.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent {
  
  images: any[] = [];
  constructor(    
    private _imageService: ImageService,
  ) {

  }

  ngOnInit() {
    this.images = this._imageService.images;
  }
}
