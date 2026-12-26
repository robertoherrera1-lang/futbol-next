import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptModule, NativeScriptFormsModule, NativeScriptRouterModule } from '@nativescript/angular';
import { AppComponent } from './app.component';
import { routes } from './app-routing.module';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { PlayersComponent } from './pages/players/players.component';
import { PlayerDetailComponent } from './pages/player-detail/player-detail.component';
import { TeamsComponent } from './pages/teams/teams.component';
import { FavoritesComponent } from './pages/favorites/favorites.component';
import { AboutComponent } from './pages/about/about.component';
import { ValidEmailDirective } from './directives/valid-email.directive';
@NgModule({
 declarations:[AppComponent,DashboardComponent,PlayersComponent,PlayerDetailComponent,TeamsComponent,FavoritesComponent,AboutComponent,ValidEmailDirective],
 imports:[NativeScriptModule,NativeScriptFormsModule,NativeScriptRouterModule.forRoot(routes)],
 bootstrap:[AppComponent],schemas:[NO_ERRORS_SCHEMA]
})
export class AppModule {}