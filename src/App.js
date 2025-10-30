import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle';
import "./Assets/styles.css"
import { library } from '@fortawesome/fontawesome-svg-core'
import { fab } from '@fortawesome/free-brands-svg-icons'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar-component';
import Middlesec from './middlesec';

function App() {
  const [sidebarState, setSidebarState] = useState(true)
  
  return (
    <div className='page'>
    <Header setSidebarOpenState={setSidebarState} currentState={sidebarState} /><br/>
    <Sidebar currentState={sidebarState}  />
   
   <Middlesec currentState={sidebarState} />
   </div>
  );
}

export default App;
library.add(fab, fas, far)