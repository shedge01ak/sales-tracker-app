import logo from "./Assets/images/desktop-logo.png";
import togglelogo from "./Assets/images/toggle-logo.png";
import listicon from "./Assets/listicon.svg";
import dashboardlogo from "./Assets/dashboardicon.svg";
// import "./Assets/styles.css";
import Accordion from 'react-bootstrap/Accordion';
import "./Assets/sidebars.css"
import { useState,useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function Sidebar({currentState}){
    
  //   const[sidebarClass,setsidebarClass]=useState("w100");
  //   const onMouseEnterHandle=()=>{
  //   setsidebarClass("w400");
  //   }
  //   const onMouseLeaveEvent=()=>{
  //    setsidebarClass("w100");
  //   }
  //   const onClickHandle=()=>{
  //  //  setclick(true);    
  //   }

    // setsidebarClass()




    console.log('currentState',currentState)
    const [expandedSidebar, setExpandedSidebar] = useState(currentState)  ;
    let sidebarClassName= expandedSidebar ? 'w400 ':'w100';  
    const [sidebarClass, setsidebarClassName] = useState(sidebarClassName)
    useEffect(()=>{
        setExpandedSidebar(currentState)
        let sidebarClassName= expandedSidebar ? 'w400':'w100';
        if(!currentState){
            setsidebarClassName('w100')
        }else{
            setsidebarClassName('w400')
        }
    },[currentState])
    
    const onMouseEnterSidebar=()=>{
        if(!currentState){
            setsidebarClassName('w400')
        }

    }
    const onMouseLeave=()=>{
        if(!currentState){
            setsidebarClassName('w100')
        }
    }
    const Sidemenuitemarray=[
      {title:"dashboard",id:"dashboard-collapse",},
      {title:"task",id:"task-collapse"},
      {title:"todo",id:"todo-collapse"},
      {title:"client",id:"client-collapse"},
      {title:"service",id:"service-collapse"},
      {title:"invoice",id:"invoice-collapse"},
      {title:"recipt",id:"receipt-collapse"},
      {title:"expenses",id:"expenses-collapse"},
      {title:"attendance",id:"attendance-collapse"},
      {title:"docinout",id:"docinout-collapse"},
      {title:"report",id:"report-collapse"},
      {title:"user",id:"user-collapse"},
      {title:"setting",id:"setting-collapse"},
    ]
// let text = "<ul>";
// let id="Orange";
// let list=fruits.map((currentElem,currentIndex)=>{
// 	if(currentElem.title == id){
    
//     console.log('id matched')
// 	}else  {
//     		//element find out to remove the attribute
//            let element= document.getElementById(currentElem.id);
//            element.classList.add("b");

// 		return "<li>"+currentElem.title+"</li>"
//     }
// })
// text += list+ "</ul>";


   
      const selectitem = (id)=>{
        console.log(id)
        const newitem = Sidemenuitemarray.map((currentelement,currentindex)=>{
        if (currentelement.title==id){
          console.log("id matched")
          let newdisplay=document.getElementById(currentelement.id);
          console.log(newdisplay.ariaDisabled)
        }else{
          let element= document.getElementById(currentelement.id);
          let buttonid=document.getElementById(currentelement.title)
          console.log(currentelement.id,element)
          buttonid.setAttribute("aria-expanded", "false")
          element.classList.remove("show");

               

        }
      }
    )
      
    }
      

    
    return( 
        <>
        <aside className= {`${sidebarClass} app-sidebar sticky`} id="sidebar" onMouseEnter={onMouseEnterSidebar} onMouseLeave={onMouseLeave} >
        {/* <aside className= {`${sidebarClass} app-sidebar sticky`} id="sidebar" onMouseEnter={onMouseEnterHandle} onMouseLeave={onMouseLeaveEvent} onClick={onClickHandle} > */}

       { sidebarClass == "w100" && (
    <>
    
    <div className=" small-logo-sec w100" >
    <a href="index-2.html" className="desktop-logo" >
    {/* <img src={logo} alt="logoimg" className="desktop-dark"/>
        <img src="../assets/images/brand-logos/toggle-dark.png" alt="logo" className="toggle-dark"/>
        <img src="../assets/images/brand-logos/desktop-dark.png" alt="logo" className="desktop-dark"/> */}
      <img src= {togglelogo} alt="logo" className="toggle-logo" />  
    </a>
</div>   </>)
}

{ sidebarClass == "w400" && (
    <>
    
    <div className="main-sidebar-header">
    <a href="index-2.html" className="desktop-logo" >
     <img src={logo} alt="logoimg" className="desktop-dark"/>
        {/* <img src="../assets/images/brand-logos/toggle-dark.png" alt="logo" className="toggle-dark"/>
        <img src="../assets/images/brand-logos/desktop-dark.png" alt="logo" className="desktop-dark"/> 
      <img src= {togglelogo} alt="logo" className="toggle-logo" />   */}
    </a>
</div>   </>)
}

<div className="main-sidebar" id="sidebar-scroll">

{
   sidebarClass == "w100" && (
    <>
    
       
       <div>
           <ul>
               <li  className="iconalignment"><img src={dashboardlogo} alt="dashboardlogo"/></li>
               <li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-file-earmark-check" viewBox="0 0 16 16">
  <path d="M10.854 7.854a.5.5 0 0 0-.708-.708L7.5 9.793 6.354 8.646a.5.5 0 1 0-.708.708l1.5 1.5a.5.5 0 0 0 .708 0z"/>
  <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2M9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5z"/>
</svg></li>
               <li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-list-task" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M2 2.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5zM3 3H2v1h1z"/>
  <path d="M5 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M5.5 7a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1zm0 4a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1z"/>
  <path fill-rule="evenodd" d="M1.5 7a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5zM2 7h1v1H2zm0 3.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm1 .5H2v1h1z"/>
</svg></li>
               <li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-person" viewBox="0 0 16 16">
  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
</svg></li>
               <li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-grid" viewBox="0 0 16 16">
  <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z"/>
</svg></li>
               <li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-record-circle" viewBox="0 0 16 16">
  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
  <path d="M11 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
</svg></li>
               <li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-receipt-cutoff" viewBox="0 0 16 16">
  <path d="M3 4.5a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5M11.5 4a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1z"/>
  <path d="M2.354.646a.5.5 0 0 0-.801.13l-.5 1A.5.5 0 0 0 1 2v13H.5a.5.5 0 0 0 0 1h15a.5.5 0 0 0 0-1H15V2a.5.5 0 0 0-.053-.224l-.5-1a.5.5 0 0 0-.8-.13L13 1.293l-.646-.647a.5.5 0 0 0-.708 0L11 1.293l-.646-.647a.5.5 0 0 0-.708 0L9 1.293 8.354.646a.5.5 0 0 0-.708 0L7 1.293 6.354.646a.5.5 0 0 0-.708 0L5 1.293 4.354.646a.5.5 0 0 0-.708 0L3 1.293zm-.217 1.198.51.51a.5.5 0 0 0 .707 0L4 1.707l.646.647a.5.5 0 0 0 .708 0L6 1.707l.646.647a.5.5 0 0 0 .708 0L8 1.707l.646.647a.5.5 0 0 0 .708 0L10 1.707l.646.647a.5.5 0 0 0 .708 0L12 1.707l.646.647a.5.5 0 0 0 .708 0l.509-.51.137.274V15H2V2.118z"/>
</svg></li>
<li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-journal-bookmark-fill" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M6 1h6v7a.5.5 0 0 1-.757.429L9 7.083 6.757 8.43A.5.5 0 0 1 6 8z"/>
  <path d="M3 0h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1h1v1a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v1H1V2a2 2 0 0 1 2-2"/>
  <path d="M1 5v-.5a.5.5 0 0 1 1 0V5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0V8h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0v.5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1z"/>
</svg></li>
<li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-calendar-date" viewBox="0 0 16 16">
  <path d="M6.445 11.688V6.354h-.633A13 13 0 0 0 4.5 7.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z"/>
</svg></li>
               <li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-arrow-repeat" viewBox="0 0 16 16">
  <path d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41m-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9"/>
  <path fill-rule="evenodd" d="M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5 5 0 0 0 8 3M3.1 9a5.002 5.002 0 0 0 8.757 2.182.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9z"/>
</svg> </li>
               <li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-journal-arrow-up" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M8 11a.5.5 0 0 0 .5-.5V6.707l1.146 1.147a.5.5 0 0 0 .708-.708l-2-2a.5.5 0 0 0-.708 0l-2 2a.5.5 0 1 0 .708.708L7.5 6.707V10.5a.5.5 0 0 0 .5.5"/>
  <path d="M3 0h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1h1v1a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v1H1V2a2 2 0 0 1 2-2"/>
  <path d="M1 5v-.5a.5.5 0 0 1 1 0V5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0V8h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0v.5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1z"/>
</svg></li>
               <li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-person-square" viewBox="0 0 16 16">
  <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
  <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm12 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1v-1c0-1-1-4-6-4s-6 3-6 4v1a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z"/>
</svg></li>
               <li  className="iconalignment"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-gear" viewBox="0 0 16 16">
  <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492M5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0"/>
  <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115z"/>
</svg></li>

           </ul>
       </div>
       </>
   )
}


   
   { 
       sidebarClass == "w400" && (
<nav className="main-menu-container nav nav-pills flex-column sub-open"> 
<div className="slide-left" id="slide-left">
 <svg xmlns="http:www.w3.org/2000/svg" fill="#7b8191" width="22" height="22" viewBox="0 0 24 24"> <path d="M13.293 6.293 7.586 12l5.707 5.707 1.414-1.414L10.414 12l4.293-4.293z"></path> </svg>
</div>
           <ul className="list-unstyled ps-0">
               <li className="li-class">
               <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-grid-1x2" viewBox="0 0 16 16">
  <path d="M6 1H1v14h5zm9 0h-5v5h5zm0 9v5h-5v-5zM0 1a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm9 0a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1zm1 8a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="dashboard" onClick={() => selectitem("dashboard")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#dashboard-collapse" aria-expanded="false">
Dashboard&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse " id="dashboard-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="abc link-body-emphasis d-inline-flex text-decoration-none rounded">Overview</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="abc link-body-emphasis d-inline-flex text-decoration-none rounded">Updates</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="abc link-body-emphasis d-inline-flex text-decoration-none rounded">Reports</a></li>
</ul>
</div>
</li>
<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-file-earmark-check" viewBox="0 0 16 16">
  <path d="M10.854 7.854a.5.5 0 0 0-.708-.708L7.5 9.793 6.354 8.646a.5.5 0 1 0-.708.708l1.5 1.5a.5.5 0 0 0 .708 0z"/>
  <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2M9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="task" onClick={() => selectitem("task")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#task-collapse" aria-expanded="false">
Tasks&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse" id="task-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Overview</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Weekly</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Monthly</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Annually</a></li>
</ul>
</div>
</li>
<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-list-task" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M2 2.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5zM3 3H2v1h1z"/>
  <path d="M5 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M5.5 7a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1zm0 4a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1z"/>
  <path fill-rule="evenodd" d="M1.5 7a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5zM2 7h1v1H2zm0 3.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm1 .5H2v1h1z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="todo" onClick={() => selectitem("todo")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#todo-collapse" aria-expanded="false">
To-Do&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse" id="todo-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">New</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Processed</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Shipped</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Returned</a></li>
</ul>
</div>
</li>

<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-person" viewBox="0 0 16 16">
  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="client" onClick={() => selectitem("client")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#client-collapse" aria-expanded="false">
Clients&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse" id="client-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">New...</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Profile</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Settings</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Sign out</a></li>
</ul>
</div>
</li>
<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-grid" viewBox="0 0 16 16">
  <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="service" onClick={() => selectitem("service")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#service-collapse" aria-expanded="false">
Services&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse" id="service-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">New...</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Profile</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Settings</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Sign out</a></li>
</ul>
</div>
</li>
<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-record-circle" viewBox="0 0 16 16">
  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
  <path d="M11 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="invoice" onClick={() => selectitem("invoice")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#invoice-collapse" aria-expanded="false">
Invoices&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse"  id="invoice-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">New...</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Profile</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Settings</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Sign out</a></li>
</ul>
</div>
</li>

<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-receipt-cutoff" viewBox="0 0 16 16">
  <path d="M3 4.5a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5M11.5 4a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1z"/>
  <path d="M2.354.646a.5.5 0 0 0-.801.13l-.5 1A.5.5 0 0 0 1 2v13H.5a.5.5 0 0 0 0 1h15a.5.5 0 0 0 0-1H15V2a.5.5 0 0 0-.053-.224l-.5-1a.5.5 0 0 0-.8-.13L13 1.293l-.646-.647a.5.5 0 0 0-.708 0L11 1.293l-.646-.647a.5.5 0 0 0-.708 0L9 1.293 8.354.646a.5.5 0 0 0-.708 0L7 1.293 6.354.646a.5.5 0 0 0-.708 0L5 1.293 4.354.646a.5.5 0 0 0-.708 0L3 1.293zm-.217 1.198.51.51a.5.5 0 0 0 .707 0L4 1.707l.646.647a.5.5 0 0 0 .708 0L6 1.707l.646.647a.5.5 0 0 0 .708 0L8 1.707l.646.647a.5.5 0 0 0 .708 0L10 1.707l.646.647a.5.5 0 0 0 .708 0L12 1.707l.646.647a.5.5 0 0 0 .708 0l.509-.51.137.274V15H2V2.118z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="recipt" onClick={() => selectitem("recipt")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#receipt-collapse" aria-expanded="false">
Receipts&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse" id="receipt-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">New...</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Profile</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Settings</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Sign out</a></li>
</ul>
</div>
</li>
<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-journal-bookmark-fill" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M6 1h6v7a.5.5 0 0 1-.757.429L9 7.083 6.757 8.43A.5.5 0 0 1 6 8z"/>
  <path d="M3 0h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1h1v1a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v1H1V2a2 2 0 0 1 2-2"/>
  <path d="M1 5v-.5a.5.5 0 0 1 1 0V5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0V8h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0v.5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="expenses" onClick={() => selectitem("expenses")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#expenses-collapse" aria-expanded="false">
Expenses&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse" id="expenses-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">New...</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Profile</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Settings</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Sign out</a></li>
</ul>
</div>
</li>
<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-calendar-date" viewBox="0 0 16 16">
  <path d="M6.445 11.688V6.354h-.633A13 13 0 0 0 4.5 7.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="attendance" onClick={() => selectitem("attendance")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#attendance-collapse" aria-expanded="false">
Attendance&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse" id="attendance-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className=" link-body-emphasis d-inline-flex text-decoration-none rounded ">New...</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className=" link-body-emphasis d-inline-flex text-decoration-none rounded">Profile</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Settings</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Sign out</a></li>
</ul>
</div>
</li>
<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-arrow-repeat" viewBox="0 0 16 16">
  <path d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41m-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9"/>
  <path fill-rule="evenodd" d="M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5 5 0 0 0 8 3M3.1 9a5.002 5.002 0 0 0 8.757 2.182.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="docinout" onClick={() => selectitem("docinout")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#docinout-collapse" aria-expanded="false">
Doc-in-out&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse" id="docinout-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">New...</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Profile</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Settings</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Sign out</a></li>
</ul>
</div>
</li>
<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-journal-arrow-up" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M8 11a.5.5 0 0 0 .5-.5V6.707l1.146 1.147a.5.5 0 0 0 .708-.708l-2-2a.5.5 0 0 0-.708 0l-2 2a.5.5 0 1 0 .708.708L7.5 6.707V10.5a.5.5 0 0 0 .5.5"/>
  <path d="M3 0h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1h1v1a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v1H1V2a2 2 0 0 1 2-2"/>
  <path d="M1 5v-.5a.5.5 0 0 1 1 0V5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0V8h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0v.5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="report" onClick={() => selectitem("report")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#report-collapse" aria-expanded="false">
Reports&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse" id="report-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">New...</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Profile</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Settings</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Sign out</a></li>
</ul>
</div>
</li>
<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-person-square" viewBox="0 0 16 16">
  <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
  <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm12 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1v-1c0-1-1-4-6-4s-6 3-6 4v1a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="user" onClick={() => selectitem("user")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#user-collapse" aria-expanded="false">
Users&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse" id="user-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">New...</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Profile</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Settings</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Sign out</a></li>
</ul>
       
   

</div>
</li>
<li className="li-class">
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-gear" viewBox="0 0 16 16">
  <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492M5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0"/>
  <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115z"/>
</svg>&nbsp;&nbsp;&nbsp;&nbsp;
<button id="setting" onClick={() => selectitem("setting")} className="btn btn-toggle d-inline-flex align-items-center rounded border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#setting-collapse" aria-expanded="false">
Settings&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>
<div className="collapse" id="setting-collapse">
<ul className="btn-toggle-nav link-body-emphasis fw-normal pb-1 small">
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">New...</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Profile</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Settings</a></li>
<li className="abc"><div className="listiconimg"></div><a href="#" className="link-body-emphasis d-inline-flex text-decoration-none rounded">Sign out</a></li>
</ul>
</div>
</li>
</ul>
</nav>
)
}






    </div></aside>
        </>                                         
  )
}

export default Sidebar;



// import React, { useState } from 'react';
// import './Assets/sidebars.css';

// const Sidebar = () => {
//   const [activeMenu, setActiveMenu] = useState(null);

//   const toggleMenu = (index) => {
//     setActiveMenu(activeMenu === index ? null : index);
//   };

//   return (
//     <div className="sidebar">
//       {menuItems.map((item, index) => (
//         <div key={index} className="sidebar-item" onMouseEnter={() => toggleMenu(index)} onMouseLeave={() => setActiveMenu(null)}>
//           <i className="icon">{item.icon}</i>
//           <span className="label">{item.label}</span>
//           {activeMenu === index && item.submenu && (
//             <div className="submenu">
//               {item.submenu.map((subitem, subindex) => (
                
//                 <div key={subindex} className="submenu-item">
//                   <i className="submenu-icon">•</i>
//                   <span>{subitem}</span>
//                 </div>
                
//               ))}
//               </div>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// };

// const menuItems = [
//   { label: 'Home', icon: '🏠', submenu: ['Dashboard', 'Profile'] },
//   { label: 'Search', icon: '🔍', submenu: ['Web', 'Images'] },
//   { label: 'Files', icon: '📁', submenu: ['Documents', 'Downloads'] },
//   { label: 'Calendar', icon: '📅', submenu: ['Events', 'Tasks'] },
//   { label: 'Settings', icon: '⚙️', submenu: ['Preferences', 'Security'] },
//   { label: 'Help', icon: '❓', submenu: ['FAQ', 'Contact'] }
// ];

// export default Sidebar;
