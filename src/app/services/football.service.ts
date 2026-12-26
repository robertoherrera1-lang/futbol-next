import { Injectable } from '@angular/core';
import { Player } from '../models/player.model';
@Injectable({providedIn:'root'})
export class FootballService {
 players:Player[]=[
 {id:1,name:'Alex Rivera',club:'Atlético Norte',position:'Delantero',number:9,country:'México',rating:91,goals:18,color:'#167a55',favorite:true},
 {id:2,name:'Mateo Cruz',club:'Capital FC',position:'Mediocampista',number:8,country:'Argentina',rating:88,goals:7,color:'#2456a6',favorite:false},
 {id:3,name:'Diego Santos',club:'Real Bahía',position:'Defensa',number:4,country:'Brasil',rating:86,goals:2,color:'#b17b22',favorite:false},
 {id:4,name:'Leo Montes',club:'Unión Verde',position:'Portero',number:1,country:'México',rating:89,goals:0,color:'#7541a5',favorite:true},
 {id:5,name:'Nico Torres',club:'Capital FC',position:'Delantero',number:11,country:'España',rating:84,goals:12,color:'#a33c43',favorite:false}];
 getPlayers(){return this.players;} getPlayer(id:number){return this.players.find(p=>p.id===id);}
 getFavorites(){return this.players.filter(p=>p.favorite);} toggleFavorite(p:Player){p.favorite=!p.favorite;}
 addDemoPlayer(){const id=Math.max(...this.players.map(p=>p.id))+1;const names=['Tomás Ríos','Emilio Luna','Gael Paredes','Bruno Salas'];const pos=['Delantero','Mediocampista','Defensa','Portero'];const p:Player={id,name:names[Math.floor(Math.random()*names.length)],club:'Club Invitado',position:pos[Math.floor(Math.random()*4)],number:10+id,country:'México',rating:75+Math.floor(Math.random()*20),goals:Math.floor(Math.random()*10),color:'#167a55',favorite:false};this.players=[...this.players,p];return p;}
}