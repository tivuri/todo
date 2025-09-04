import { useState, useEffect, } from 'react'
import Row from './components/Row'
import './App.css'
import axios from 'axios'

const url = "http://localhost:3001"

function App() {
  const [task, setTask] = useState('') // state variables (tilamuuttuja)
  const [tasks, setTasks] = useState([]) // state variables (tilamuuttuja)

  useEffect(() => {
    axios.get(url)
    .then(response => {
      setTasks(response.data)
    })
    .catch(error => {
      alert(error.response.data ? error.response.data.message: error)
    })
  }, [])


  const addTask = () => { // nimetön funktio (yleensä käytetään jos funktiota käytetään vain yhdessä kohdassa)
    const newTask = { description: task }

    axios.post(url + "/create", {task: newTask})
    .then(response => {
      setTasks([...tasks, response.data]) // lisätään tehtävä "tasks" tilamuuttujaan ja luodaan uusi array "task" missä tehtävä on
    setTask('')
    })
    .catch(error => {
      alert(error.response ? error.response.data.error.message: error)
    })
    
  }

  const deleteTask = (deleted) => { //funktio mikä saa tehtävän parametrinä (deleted) ja se poistaa itemin arraysta filterin avulla
    axios.delete(url + "/delete/" + deleted)
    .then(response => {
      setTasks(tasks.filter(item => item.id !== deleted))
    })
    .catch(error => {
      alert(error.response ? error.response.data.error.message: error)
    })
  }


  return (
    <div id ="container">
      <h3>Todos</h3>
      <form>
        <input placeholder='Add new task' // input kentän sisäinen teksti
        value= {task} 
        onChange={e => setTask(e.target.value)} 
        onKeyDown={e => {
          if (e.key === 'Enter') {
            e.preventDefault () // estetään sivun päivittyminen koska backendiin ei lähetetä mitään vielä
            addTask () // "addTask" funktio lisää uuden muuttamattoman (immutable) taskin. jos lisätään uusi taski lisäksi koko array luodaan uudestaan missä molemmat taskit 
          }
        }}
        />
      </form>
      <ul>
        {
          tasks.map(item => ( // jos tässä kohtaa käyttää aaltosulkeita pitää muistaa laittaa return ennen itemin kutsumista
           <Row item={item} key={item.id} deleteTask={deleteTask} />  
          ))
        }
      </ul>
    </div>
      
  )
}

export default App
