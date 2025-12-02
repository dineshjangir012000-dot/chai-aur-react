import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'

function MyApp () { 
  return (
    <div>
      <h1>Custon App | Chai</h1>
    </div>
  )
}

// const reactElement = {
//     type : 'a',
//     props : {
//         href : 'https://google.com',
//         target : '_blank'
//     },
//     children : 'click me to visit google'
// }

const anotherElement = (
  <a href="https://google.com" target='_blank'>Visit Google</a>
)

const anotheruser = "Chai aur React"

const reactElement = React.createElement (
  'a',                                               // 1st paraetar = always a tag(a / p/ h1)
  {href: 'https://google.com',target : '_blank'},   // 2nd paraetar = an object
  'click me to visit Google'   ,                     // 3rd paraetar = direct text
  anotheruser
)

createRoot(document.getElementById('root')).render(

    //  <App /> 
    // <MyApp />
    // anotherElement

    reactElement
)
