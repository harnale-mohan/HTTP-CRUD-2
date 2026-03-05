import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { LangService } from '../../services/lang.service';

@Component({
  selector: 'app-lang-form',
  templateUrl: './lang-form.component.html',
  styleUrls: ['./lang-form.component.scss']
})
export class LangFormComponent implements OnInit {
  @ViewChild('langForm') langForm !: NgForm
  editId !: string
  isInEditMode : boolean = false
  constructor(
    private _langService : LangService
  ) { }

  ngOnInit(): void {
    this.patchValue()
  }

  onLangAdd(){
    let newLang = this.langForm.value

    this._langService.onNewAdd(newLang)
      .subscribe({
        next : data=>{
          this._langService.setNewLang({...newLang, id : data.name})
        },
        error : err=>{
          console.log(err);
          
        }
      })
  }

  patchValue(){
    this._langService.editLangObs$
      .subscribe({
        next : data =>{
          this.langForm.form.patchValue(data)
          this.editId = data.id
          this.isInEditMode = true
        }
      })
  }

}
