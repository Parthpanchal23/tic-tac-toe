import { useState } from "react";
import GameBoard from "./Components/GameBoard";
import Player from "./Components/Player";
import Log from "./Components/Log";
function App() {
  const [activePlayer,setActivePlayer]=useState('X');
  const [gameTurn,setGameTurn]=useState([])

  function handleSelectSquare(rowIndex,colIndex) {
    setActivePlayer((curActivePlayer)=>(curActivePlayer === 'X'? 'O' : 'X'))
    setGameTurn(prevTurns=>{
      let currentPlayer = 'X';
      
      if(prevTurns.length > 0 && prevTurns[0].Player === 'X') {
        currentPlayer = 'O';
      }
      const updatedTurns = [{
        square:{row:rowIndex,col:colIndex},
        Player:currentPlayer},...prevTurns];
        
        console.log("currentPlayer",currentPlayer)
      return updatedTurns;
    })
  }
  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name='Player1' symbol="X" isActive={activePlayer === 'X'}/> 
          <Player name='Player2' symbol="O" isActive={activePlayer === 'O'}/> 
        </ol>
        
        <GameBoard onSelectSquare={handleSelectSquare} turns= {gameTurn}/>
      </div>
      <Log turns={gameTurn}/>
    </main>
  );
}

export default App;
