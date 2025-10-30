import ReactApexChart from "react-apexcharts";
import verticaldropdownbutton from "./Assets/threeverticaldots.svg"
function Piechart(){
    const data = {
          
        series: [44, 55,43, 22],
        options: {
          chart: {
            width: 380,
            type: 'pie',
          },
          labels: ['Mobile', 'Desktop', 'Laptop', 'Tablet'],
          responsive: [{
            breakpoint: 480,
            options: {
              chart: {
                width: 200
              },
              legend: {
                position: 'bottom'
              }
            }
          }]
        },
      
      
      };
    
    return(
        <div className="col-xxl-3 col-xl-4">
            <div className="card custom-card">
                <div className="card-header justify-content-between">
                    <div className="crd-title">Leads</div>
                    <div className="dropdown">
                         <a aria-label="anchor" href="javascript:void(0);" className="btn btn-icon btn-sm btn-light" data-bs-toggle="dropdown">
                         <i><img src={verticaldropdownbutton} alt="dd" /></i>
                         </a>
                              <ul className="dropdown-menu"> 
                                <li><a className="dropdown-item" href="javascript:void(0);">Week</a></li>
                                <li><a className="dropdown-item" href="javascript:void(0);">Month</a></li> 
                                <li><a className="dropdown-item" href="javascript:void(0);">Year</a></li>
                             </ul> 
                    </div>
                </div>
                <div className="card-body">
                <ReactApexChart options={data.options} series={data.series} type="pie"  />
                </div>
                <div className="card-footer">
                  <div className="row row-cols-12"> 
                  <div className="col-6 p-0">
                   <div className="ps-4 py-3 pe-3 d-flex align-items-center flex-wrap justify-content-center gap-3"> 
                   <div>
                    <span className="avatar bg-primary-transparent svg-primary"> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none"></path><path d="M7 4h9v14H7z" opacity=".3"></path><path d="M15.5 1h-8C6.12 1 5 2.12 5 3.5v17C5 21.88 6.12 23 7.5 23h8c1.38 0 2.5-1.12 2.5-2.5v-17C18 2.12 16.88 1 15.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5-4H7V4h9v14z"></path></svg> </span>
                     </div> 
                     <div> <span className="text-muted fs-12 mb-1 d-inline-block">Mobile </span> <div><span className="fs-16">1,624</span> 
                     </div> </div> </div> </div> <div className="col-6 p-0"> <div className="p-3 d-flex align-items-center flex-wrap justify-content-center gap-3"> <div> <span className="avatar bg-secondary-transparent svg-secondary"> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none"></path><path d="M3 4h18v12H3z" opacity=".3"></path><path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H3V4h18v12z"></path></svg> </span> </div> <div> <span className="text-muted fs-12 mb-1 d-inline-block">Desktop </span> <div><span className="fs-16">1,267</span> </div> </div> </div> </div> <div className="col-6 p-0"> <div className="p-3 d-flex align-items-center flex-wrap justify-content-center gap-3"> <div> <span className="avatar bg-success-transparent svg-success"> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none"></path><path d="M4 5h16v11H4z" opacity=".3"></path><path d="M20 18c1.1 0 1.99-.9 1.99-2L22 5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2H0c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2h-4zM4 5h16v11H4V5zm8 14c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"></path></svg> </span> </div> <div> <span className="text-muted fs-12 mb-1 d-inline-block">Laptop </span> <div><span className="fs-16">1,153</span> </div> </div> </div> </div> <div className="col-6 p-0"> <div className="p-3 d-flex align-items-center flex-wrap justify-content-center gap-3"> <div> <span className="avatar bg-danger-transparent svg-danger"> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0zm0 0h24v24H0V0z" fill="none"></path><path d="M4.75 3h14.5v16H4.75z" opacity=".3"></path><path d="M18 0H6C4.34 0 3 1.34 3 3v18c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V3c0-1.66-1.34-3-3-3zm-4 22h-4v-1h4v1zm5.25-3H4.75V3h14.5v16z"></path></svg> </span> </div> 
                     <div> <span className="text-muted fs-12 mb-1 d-inline-block">Tablet </span> <div><span className="fs-16">679</span> 
                     </div> </div> </div> </div> </div>

                </div>
                

            </div>
        </div>
    )
}
export default Piechart;