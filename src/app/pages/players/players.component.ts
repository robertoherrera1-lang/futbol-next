import {Component} from '@angular/core';import {RouterExtensions} from '@nativescript/angular';import {action} from '@nativescript/core';import {Toast} from 'nativescript-toast';
import {FootballService} from '../../services/football.service';import {Player} from '../../models/player.model';
@Component({selector:'ns-players',templateUrl:'./players.component.html'})
export class PlayersComponent{
 searchText='';email='';players:Player[];
 constructor(public football:FootballService,private router:RouterExtensions){this.players=football.getPlayers();}
 get filteredPlayers(){const q=this.searchText.toLowerCase().trim();return this.players.filter(p=>p.name.toLowerCase().includes(q)||p.club.toLowerCase().includes(q)||p.position.toLowerCase().includes(q));}
 openPlayer(p:Player){this.router.navigate(['/player',p.id]);}
 async changePosition(p:Player){const choice=await action({title:'Cambiar posición',message:`Selecciona la posición de ${p.name}`,cancelButtonText:'Cancelar',actions:['Delantero','Mediocampista','Defensa','Portero']});if(choice&&choice!=='Cancel'){p.position=choice;Toast.makeText(`${p.name}: ${choice}`).show();}}
 onPullToRefresh(args:any){const view=args.object;setTimeout(()=>{const p=this.football.addDemoPlayer();this.players=[...this.football.getPlayers()];view.refreshing=false;Toast.makeText(`Nuevo jugador: ${p.name}`).show();},800);}
 toggleFavorite(p:Player){this.football.toggleFavorite(p);Toast.makeText(p.favorite?'Agregado a favoritos':'Quitado de favoritos').show();}
 onDoubleTap(p:Player,event:any){this.toggleFavorite(p);this.animateFavorite(event.object);}
 animateFavorite(view:any){view.animate({rotate:360,duration:450}).then(()=>view.animate({rotate:0,duration:1}));}
 sendSearch(){if(this.email&&!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(this.email)){Toast.makeText('Revisa el formato del correo').show();return;}Toast.makeText('Búsqueda actualizada').show();}
}