import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
@Component({selector:'ns-app',templateUrl:'./app.component.html'})
export class AppComponent { constructor(private router:RouterExtensions){} go(path:string){this.router.navigate([path]);} }