import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { PlayersComponent } from './pages/players/players.component';
import { PlayerDetailComponent } from './pages/player-detail/player-detail.component';
import { TeamsComponent } from './pages/teams/teams.component';
import { FavoritesComponent } from './pages/favorites/favorites.component';
import { AboutComponent } from './pages/about/about.component';
export const routes:Routes=[
 {path:'',component:DashboardComponent},{path:'players',component:PlayersComponent},
 {path:'player/:id',component:PlayerDetailComponent},{path:'teams',component:TeamsComponent},
 {path:'favorites',component:FavoritesComponent},{path:'about',component:AboutComponent}
];