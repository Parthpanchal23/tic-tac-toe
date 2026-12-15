import {useState} from 'react'
// const initialGameBoard=[
//     [null,null,null],
//     [null,null,null],
//     [null,null,null],
// ]
function GameBoard({onSelectSquare,board}) {
  // let gameBoard =initialGameBoard;
  // for(const turn of turns){
  //   const {square,Player} = turn;
  //   const {row,col} = square;
  //   gameBoard[row][col] = Player;
  // }

  return (
    <ol id="game-board">
      {board.map((row,rowIndex)=>(
      <li key={rowIndex}>
        <ol>
            {row.map((playerSymboll,colIndex)=><li key={colIndex}><button onClick={()=>onSelectSquare(rowIndex,colIndex)} disabled={playerSymboll!== null}>{playerSymboll}</button></li>)}
        </ol>
      </li>
      ))}
    </ol>
  )
}

export default GameBoard
