import {useState} from 'react';
import Game2048 from '../games/Game2048';import Memory from '../games/Memory';import Sliding from '../games/Sliding';
import TicTacToe from '../games/TicTacToe';import Minesweeper from '../games/Minesweeper';
// Add a new game: create a component in src/games and add a line here.
const GAMES=[
 {id:'2048',icon:'🔢',name:'2048',desc:'Merge tiles to reach 2048',C:Game2048},
 {id:'memory',icon:'🧠',name:'Memory Match',desc:'Find all the pairs',C:Memory},
 {id:'slide',icon:'🧩',name:'Sliding Puzzle',desc:'Put the tiles in order',C:Sliding},
 {id:'ttt',icon:'❌',name:'Tic-Tac-Toe',desc:'Beat the CPU',C:TicTacToe},
 {id:'mine',icon:'💣',name:'Minesweeper',desc:'Clear the field',C:Minesweeper},
];
export default function Games(){
 const [id,setId]=useState(null),g=GAMES.find(x=>x.id===id);
 if(g)return <><div className="bar"><button className="btn" onClick={()=>setId(null)}>← Games</button><h2 style={{margin:0}}>{g.icon} {g.name}</h2></div><div className="card"><g.C/></div></>;
 return <><h2>🎮 Mini Games</h2><div className="gmenu">{GAMES.map(x=><button key={x.id} className="gtile card" onClick={()=>setId(x.id)}>
  <span style={{fontSize:40}}>{x.icon}</span><b>{x.name}</b><span className="meta" style={{margin:0}}>{x.desc}</span></button>)}</div></>;
}
