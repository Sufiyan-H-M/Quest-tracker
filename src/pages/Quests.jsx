import React, { useEffect, useState } from 'react'
import './Quests.css'
import Questcard from '../components/Questcard';

const Quests = () => {
    const [quests, setQuests] = useState([]);

    const [title, setTitle] = useState("");
    const [xp, setXp] = useState("");

    const [playerxp, setPlayerxp] = useState(0);
    const [idArr, setIdArr]  = useState([]);

    const [level, setLevel] = useState(1);

    function addQuest(e){
        e.preventDefault();

        const newQuest = {
            id : Date.now(),
            title,
            xp, 
        }

        if(newQuest.title == "" || newQuest.xp == ""){
          alert("Fill all fields");
        } else{
          setQuests([...quests, newQuest]);
          setTitle("");
          setXp("");
        }
    }

function toggleQuest(id) {
  setQuests(
    quests.map((quest) =>
      quest.id === id
        ? {
            ...quest,
            completed: !quest.completed,
          }
        : quest
    )
  );
}

function deleteQuest(id){
  setQuests(
    quests.filter((quest)=>{
      return quest.id !== id;
    })
  );
}

function handlePlayerxp(id){
  let xpEarned = 0;
   
    quests.forEach((quest) => {
    if (quest.id == id && !idArr.includes(quest.id)) {
      xpEarned = quest.xp;
      setIdArr(prev => [...prev, quest.id]);
    }
  });

    setPlayerxp(prev => prev + Number(xpEarned));
}


function handleLevel(){
  setLevel(Math.floor(playerxp/1000));
}

useEffect(()=>{
  handleLevel();
}, [playerxp]);




  return (
    <div className='quest-container'>
    <div className='quests-bar'>
    <h2>Quests</h2>
    <h2 className='playerxp'>PlayerXP: {playerxp}</h2>
    <h2 className='level'>Level: {level}</h2>
    </div>

    <form onSubmit={addQuest} className='quest-form'>
        <div><label htmlFor="quest-name">Quest name: </label>
        <input id="quest-name" value={title} onChange={(e)=>{setTitle(e.target.value)}} type="text" placeholder='Quest name'/></div>
        <div><label htmlFor="xp">XP: </label>
        <input id="xp" value={xp} onChange={(e)=>{setXp(e.target.value)}} type="number" placeholder='xp'/></div>
        <button type='submit'>Add Quest</button>
    </form>

    <div className='quest-list'>
    {
        quests.map((quest)=>{
            return (
                  <div key={quest.id} className='quest-c'>
                        <Questcard title={quest.title} xp={quest.xp} updatexp={()=>{toggleQuest(quest.id), handlePlayerxp(quest.id)}} deleteQuest = {()=>{
                          deleteQuest(quest.id)}} completed={quest.completed}/>
                        <hr></hr>
                  </div>
            )
        })
    }</div>
    
    </div>
  )
}

export default Quests