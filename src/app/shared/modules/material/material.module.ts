import { NgModule } from '@angular/core';
import { MatButtonModule} from '@angular/material/button'
import { MatIconModule} from '@angular/material/icon'
import { MatDialogModule } from '@angular/material/dialog'
import { MatSnackBarModule} from '@angular/material/snack-bar'
import { MatCardModule} from '@angular/material/card'
import { MatDividerModule } from '@angular/material/divider'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'
import { FormsModule } from '@angular/forms'



let matArr = [MatButtonModule, MatIconModule, MatDialogModule, MatSnackBarModule, MatCardModule, MatDividerModule, MatProgressSpinnerModule, FormsModule]

@NgModule({
  imports: [...matArr],
  exports : [...matArr]
})
export class MaterialModule { }
