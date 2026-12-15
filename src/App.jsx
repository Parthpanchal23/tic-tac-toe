import { useState } from "react";
import GameBoard from "./Components/GameBoard";
import Player from "./Components/Player";
import Log from "./Components/Log";
import { WINNING_COMBINATIONS } from "./winning-combination";
import GameOver from "./Components/GameOver";

const initialGameBoard=[
    [null,null,null],
    [null,null,null],
    [null,null,null],
]


 

// function deriveactivePlayer(gameturns) {
//   let currentPlayer = 'X';
      
//       if(gameTurn.length > 0 && gameTurn[0].Player === 'X') {
//         currentPlayer = 'O';
//       }
//       return currentPlayer;
// }


function App() {
  let winner;
  let gameBoard =initialGameBoard;
  let hasDraw;

  const [activePlayer,setActivePlayer]=useState('X');
  const [gameTurn,setGameTurn]=useState([])



  function handleSelectSquare(rowIndex,colIndex) {
    setActivePlayer((curActivePlayer)=>(curActivePlayer === 'X'? 'O' : 'X'))

    // const activePlayers=deriveactivePlayer(gameTurn);
 

  for(const turn of gameTurn){
    const {square,Player} = turn;
    const {row,col} = square;
    gameBoard[row][col] = Player;
  }

 
  for(const combination of WINNING_COMBINATIONS){
  const firstSymbol =gameBoard[combination[0].row][combination[0].column]
  const secondSymbol=gameBoard[combination[1].row][combination[1].column]
  const thirdSymbol=gameBoard[combination[2].row][combination[2].column]

  if(firstSymbol && firstSymbol===secondSymbol&& firstSymbol === thirdSymbol){
    winner =firstSymbol
  }
}

  hasDraw = gameTurn?.length === 9 && !winner;
  
    setGameTurn(prevTurns=>{
      let currentPlayer = 'X';  
      
      if(prevTurns.length > 0 && prevTurns[0].Player === 'X') {
        currentPlayer = 'O';
      }
      // const currentPlayer= deriveactivePlayer(prevTurns);
      const updatedTurns = [{
        square:{row:rowIndex,col:colIndex},
        Player:currentPlayer},...prevTurns];
        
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
        {(winner||hasDraw) && <GameOver winner={winner}/>}
        <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard}/>
      </div>
      <Log turns={gameTurn}/>
    </main>
  );
}

export default App;
