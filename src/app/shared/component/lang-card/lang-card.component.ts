import { Component, Input, OnInit } from '@angular/core';
import { Ilang } from '../../models/lang';
import { LangService } from '../../services/lang.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-lang-card',
  templateUrl: './lang-card.component.html',
  styleUrls: ['./lang-card.component.scss']
})
export class LangCardComponent implements OnInit {
  @Input() lang !: Ilang
  constructor(
    private _langService: LangService,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onRemove(id: string) {
    let MatConfig = new MatDialogConfig()
    MatConfig.disableClose = true
    MatConfig.data = `Are You Sure You Want To Delete That Langguage Blog.`
    MatConfig.width = '600px'

    let matDialogRef = this._matDialog.open(GetconfirmComponent, MatConfig)

    matDialogRef.afterClosed().subscribe(flag => {
      if (flag) {
        this._langService.onLangRemove(id)
          .subscribe({
            next: data => {
              this._langService.setRemoveLang(id)
            },
            error: err => {
              console.log(err);

            }
          })
      }
    })
  }

  onEdit(lang : Ilang){
    this._langService.setEditLang(lang)
  }

}
