import { useState } from 'react'
import './App.css'

function App() {
  const [image, setImage] = useState(0)

  const birds = [
    {
      url:"https://images.unsplash.com/photo-1730345021613-24ea880d8856?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3",
      name:"Eagle",
      info:"“With the vision of an Eagle, success is always in sight.” 🦅✨"
    },{
   url:"https://images.unsplash.com/photo-1592485316742-bb9b957303b8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name:"Owl",
      info:"“The Owl sees what others miss in the silence of the night.”"
    },{
      url:"https://images.unsplash.com/photo-1527710265200-4fea905bb92e?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name:"Parrot",
      info:"“A Parrot teaches us that even simple words can bring happiness.”"
    },{
      url:"https://images.unsplash.com/photo-1507098926331-8d324b139d15?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name:"Kingfisher",
      info:"“Like a Kingfisher, stay patient and strike at the right moment.”"
    },{
       url:"https://images.unsplash.com/photo-1585818910806-89bd1c9c6a6b?q=80&w=1090&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name:"Tucon",
      info:"The colorful beak of a Toucan reminds us to stand out and be unique.”"
    },{
      url:"https://images.unsplash.com/photo-1635604133914-e68aa11e99a5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name:"HummingBird",
      info:"Like the hummingbird, find joy in the smallest moments and keep moving with grace."
    },{
      url:"https://images.unsplash.com/photo-1618420124161-3397052ceff6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name:"Peacock",
      info:"The peacock teaches us to embrace our true colors and proudly show our beauty to the world."
    },{
      url:"https://images.unsplash.com/photo-1659730263075-3091d2d86159?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name:"Canary Finches",
      info:"Canary finches are small, colorful songbirds known for their cheerful singing and lively personalities."
    }

  ]

  const bird = birds[image]
  function forward() {
    setImage((image+1)%birds.length);
  }
  function backward() {
    setImage((image-1+birds.length)%birds.length);
  }

  return (
    <>
     <div  style={{backgroundImage:`url(${bird.url})`}} className='image'>

  <h1 key={image} className='name'>{bird.name}</h1>
  <p key={image + "info"} className='info'>{bird.info}</p>
  <div className='buttons'>
  <button onClick={forward}  className='forward'><i class="fa-solid fa-forward"></i></button>
  <button onClick={backward} className='backward'><i class="fa-solid fa-backward"></i></button>
  </div>
     </div>
     
    </>
  )
}

export default App
