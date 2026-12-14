import React, { useState } from 'react'

function Player({name,symbol}) {
    const[playerName,setPlayerName] = useState(name);
    const [isEditing,setIsEditing] = useState(false);

  function handleEditClick() {
    setIsEditing((editing)=>!editing);
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }
  let editablePlayer = <span className="player-name">{playerName}</span>;

  if(isEditing) {
    editablePlayer = <input type="text" onChange={handleChange} required value={playerName}/>
  }
  return (
       <li>
            <span className="player-info">
            {editablePlayer}
            <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{isEditing?"Save":"Edit"}</button>
        </li>
  )
}

export default Player
