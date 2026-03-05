import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ilang } from '../models/lang';

@Injectable({
  providedIn: 'root'
})
export class LangService {
  BASE_URL :string = environment.BASE_URL
  LANG_URL : string = `${this.BASE_URL}/languages.json`

  constructor(
    private _http : HttpClient
  ) { }

  private newLangAddSub$ : Subject<Ilang> = new Subject<Ilang>()
  newLAngAddObs$  : Observable<Ilang> = this.newLangAddSub$.asObservable()

  private removeLangSub$ : Subject<string> = new Subject<string>()
  removeLangObs$ : Observable<string> = this.removeLangSub$.asObservable()

  private editLangSub$ : Subject<Ilang> = new Subject<Ilang>()
  editLangObs$ : Observable<Ilang> = this.editLangSub$.asObservable()

  setNewLang(lang : Ilang){
    this.newLangAddSub$.next(lang)
  }

  setRemoveLang(id : string){
    this.removeLangSub$.next(id)
  }

  setEditLang(lang : Ilang){
    this.editLangSub$.next(lang)
  }

  fetchAllLang() : Observable<any>{
   return this._http.get<any>(this.LANG_URL)
                                      .pipe(
                                        map(obj=>{
                                          let langArr = []
                                          for(const key in obj){
                                            langArr.push({...obj[key], id : key})
                                          }
                                          return langArr
                                        })
                                      )
  }

  onNewAdd(lang : any): Observable<any>{
   return this._http.post<any>(this.LANG_URL, lang)
  }

  onLangRemove(id : string) : Observable<any>{
    let REMOVE_URL = `${this.BASE_URL}/languages/${id}.json`
    return this._http.delete<any>(REMOVE_URL)
  }

  onUpdate(lang : Ilang): Observable<Ilang>{
    let UPDATE_URL = `${this.BASE_URL}/languages/${lang.id}.json`
    return this._http.patch<Ilang>(UPDATE_URL, lang)
  }
}
