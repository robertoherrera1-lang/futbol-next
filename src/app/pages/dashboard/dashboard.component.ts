import {Component} from '@angular/core';import {RouterExtensions} from '@nativescript/angular';import {FootballService} from '../../services/football.service';
@Component({selector:'ns-dashboard',templateUrl:'./dashboard.component.html'})
export class DashboardComponent{constructor(public football:FootballService,private router:RouterExtensions){}open(p:string){this.router.navigate([p]);}}