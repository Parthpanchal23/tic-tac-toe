import React from 'react'

function Log({turns}) {
    console.log("turns",turns)
  return (
    <ol>
     {turns.map(turn=><li key={`${turn.square.row}${turn.square.col}`}>
            {turn.Player} selected {turn.square.row},{turn.square.col}
            </li>)}
    </ol>
  )
}

export default Log
