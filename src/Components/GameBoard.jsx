import {useState} from 'react'
const initialGameBoard=[
    [null,null,null],
    [null,null,null],
    [null,null,null],
]
function GameBoard({onSelectSquare,turns}) {
  let gameBoard =initialGameBoard;
  for(const turn of turns){
    const {square,Player} = turn;
    const {row,col} = square;
    console.log("gameBoard",turn,row,col,Player);
    gameBoard[row][col] = Player;
  }

  return (
    <ol id="game-board">
      {gameBoard.map((row,rowIndex)=>(
      <li key={rowIndex}>
        <ol>
            {row.map((playerSymboll,colIndex)=><li key={colIndex}><button onClick={()=>onSelectSquare(rowIndex,colIndex)}>{playerSymboll}</button></li>)}
        </ol>
      </li>
      ))}
    </ol>
  )
}

export default GameBoard
