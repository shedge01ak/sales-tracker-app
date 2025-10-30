import Rowonechartsec from "./Uppercharts";
import BoxChart from "./chart";
import Piechart from "./Piechart";
import Mapcomponent from "./Map";
import Recentactivity from "./Activity";
import Deals from "./Deals";
import Topleads from "./Leads";
import Dealstatistics from "./Dealstats";

function Middlesec({currentState}){
    let middlesecClass = currentState ? "app-content main-content" : "main-content app-large-content";
    return(
        <div className={middlesecClass}>
            <div className="container-fluid">
            <div className="my-4 page-header-breadcrumb d-flex align-items-center justify-content-between flex-wrap gap-2"> 
                <div> 
                    <h1 className="page-title fw-medium fs-18 mb-2">CRM</h1> 
                    <div className=""> 
                        <nav> <ol className="breadcrumb mb-0"> 
                            <li className="breadcrumb-item">
                                <a href="javascript:void(0);">Dashboards</a>
                            </li> 
                            <li className="breadcrumb-item active" aria-current="page">CRM</li>
                             </ol>
                        </nav>
                    </div> 
                </div>
                         <div className="btn-list">
                             <button className="btn btn-primary-light btn-wave me-2 waves-effect waves-light">
                                 <i className="bx bx-crown align-middle"></i> Plan Upgrade </button>
                             <button className="btn btn-secondary-light btn-wave me-0 waves-effect waves-light">
                                 <i className="ri-upload-cloud-line align-middle"></i> Export Report </button>
                        </div> 
            </div>
            <Rowonechartsec />
             <div className="row">
               
                <BoxChart />
                <Piechart /> 
             </div>
            <div className="row">
                <Mapcomponent />
            </div>
             <div>
                <Recentactivity />
            </div>
            <div>
                <Deals />
            </div>
            <div>
                <Topleads />
            </div>
            <div>
                <Dealstatistics />
            </div> 
            </div>
        </div>
    )
}
export default Middlesec;