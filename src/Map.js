import geography from "./features.json"
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import "./Assets/mapstyle.css"
function Mapcomponent(){
    return(
      <div className="col-xxl-3">
        <div class="card custom-card">
         <div class="card-header">
          <div class="card-title">
           Customers By Countries </div> 
           </div> 
           <div class="card-body">
    <div className="text-center jvm-container" >       
    <ComposableMap>
      <Geographies geography={geography}>
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography className="path" key={geo.rsmKey} geography={geo} />
          ))
        }
      </Geographies>
    </ComposableMap>
    </div>
           <div class="row row-cols-12"> 
            <div class="col-6 p-0"> 
                <div class="ps-4 py-3 pe-3 d-flex align-items-center justify-content-center gap-3"> 
                    <div class="d-flex align-items-center">
                         <span class="avatar avatar-xs me-2"> <img src="../assets/images/flags/india_flag.jpg" alt="" class="rounded-1" /> </span>
                         India - 20,134 </div> 
                </div>
            </div>
            <div class="col-6 p-0"> 
                <div class="p-3 d-flex align-items-center justify-content-center gap-3"> 
                    <div class="d-flex align-items-center"> 
                        <span class="avatar avatar-xs me-2"> <img src="../assets/images/flags/canada_flag.jpg" alt="" class="rounded-1" /> </span>Canada - 16,382 </div>
                 </div> 
            </div> 
            <div class="col-6 p-0">
                 <div class="p-3 d-flex align-items-center justify-content-center gap-3">
                     <div class="d-flex align-items-center">
                         <span class="avatar avatar-xs me-2"> <img src="../assets/images/flags/us_flag.jpg" alt="" class="rounded-1" /> </span>Usa - 13,293 </div>
                 </div> 
            </div>
            <div class="col-6 p-0">
                 <div class="p-3 d-flex align-items-center justify-content-center gap-3"> 
                    <div class="d-flex align-items-center">
                         <span class="avatar avatar-xs me-2"> <img src="../assets/images/flags/singapore_flag.jpg" alt="" class="rounded-1" /> </span>Singapore - 12,635 </div> 
                 </div> 
            </div> </div>
            
            </div>
            </div> 
            </div>

    )
}
export default Mapcomponent;