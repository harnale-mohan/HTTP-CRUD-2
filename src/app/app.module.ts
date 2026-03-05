import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { GetconfirmComponent } from './shared/component/getconfirm/getconfirm.component';
import { LangDashboardComponent } from './shared/component/lang-dashboard/lang-dashboard.component';
import { LangCardComponent } from './shared/component/lang-card/lang-card.component';
import { LangFormComponent } from './shared/component/lang-form/lang-form.component';
import { HttpClientModule } from '@angular/common/http';
import { MaterialModule } from './shared/modules/material/material.module';

@NgModule({
  declarations: [
    AppComponent,
    GetconfirmComponent,
    LangDashboardComponent,
    LangCardComponent,
    LangFormComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
