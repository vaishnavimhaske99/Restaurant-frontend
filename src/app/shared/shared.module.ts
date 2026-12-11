import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from './loader/loader.component';
import { ConfirmationDialogComponent } from './confirmation-dialog/confirmation-dialog.component';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { PaginationComponent } from './pagination/pagination.component';
import { ImageUploadComponent } from './image-upload/image-upload.component';



@NgModule({
  declarations: [
    LoaderComponent,
    ConfirmationDialogComponent,
    SearchBarComponent,
    PaginationComponent,
    ImageUploadComponent
  ],
  imports: [
    CommonModule
  ]
})
export class SharedModule { }
