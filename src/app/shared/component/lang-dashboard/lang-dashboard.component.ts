import { Component, OnInit } from '@angular/core';
import { LangService } from '../../services/lang.service';
import { Ilang } from '../../models/lang';

@Component({
  selector: 'app-lang-dashboard',
  templateUrl: './lang-dashboard.component.html',
  styleUrls: ['./lang-dashboard.component.scss']
})
export class LangDashboardComponent implements OnInit {
  langArr !: Ilang[]

  constructor(
    private _langService : LangService
  ) { }

  ngOnInit(): void {
    this.fetchAllLang()
    this.onLangAdd()
    this.onRemoveLang()
  }

  fetchAllLang(){
    this._langService.fetchAllLang()
      .subscribe({
        next : data=>{
          this.langArr= data
        },
        error : err=>{
          console.log(err);
          
        }
      })
  }

  onLangAdd(){
    this._langService.newLAngAddObs$
      .subscribe({
        next : data=>{
          this.langArr.push(data)
        }
      })
  }

  onRemoveLang(){
    this._langService.removeLangObs$
      .subscribe({
        next : data=>{
          let getIndex = this.langArr.findIndex(l => l.id == data)
          this.langArr.splice(getIndex,1)
        },
        error: err=>{
          console.log(err); 
        }
      })
  }

}
