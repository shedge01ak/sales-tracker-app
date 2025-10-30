function Topleads(){
    return(
        <div className="col-xxl-3">
        <div className="card custom-card">
        <div class="card-header justify-content-between">
             <div class="card-title">Top Leads</div>
             <div class="dropdown"> 
                <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-sm btn-light" data-bs-toggle="dropdown" aria-expanded="false">
                     <i class="fe fe-more-vertical"></i> </a>
                    <ul class="dropdown-menu">
                         <li><a class="dropdown-item" href="javascript:void(0);">Week</a></li>
                         <li><a class="dropdown-item" href="javascript:void(0);">Month</a></li> 
                         <li><a class="dropdown-item" href="javascript:void(0);">Year</a></li> 
                    </ul>
             </div> 
        </div>
        <div class="card-body"> 
        <ul class="list-unstyled crm-top-deals mb-0">
         <li> <div class="d-flex align-items-center flex-wrap">
         <div class="me-2 lh-1">
             <span class="avatar avatar-rounded"> <img src="../assets/images/faces/10.jpg" alt="" /> </span> 
         </div>
        <div class="flex-fill"> 
            <span class="fs-14 d-block mb-1">Michael Jordan</span> <span class="text-muted fs-12">michael.jordan@example.com</span> </div>
             <div> <span class="badge bg-warning-transparent">Warm Leads</span> </div>
              </div> 
            </li> 
         <li> <div class="d-flex align-items-center flex-wrap">
            <div class="me-2 lh-1">
                 <span class="avatar avatar-rounded bg-warning-transparent"> <img src="../assets/images/faces/6.jpg" alt="" /> </span>
            </div> 
            <div class="flex-fill"> 
                <span class="fs-14 d-block mb-1">Emigo Kiaren</span>
                 <span class="text-muted fs-12">emigo.kiaren@gmail.com</span>
            </div>
             <div> <span class="badge bg-info-transparent">Hot Leads</span> </div> 
             </div> 
             </li>
              <li> <div class="d-flex align-items-center flex-wrap">
                 <div class="me-2 lh-1">
                     <span class="avatar avatar-rounded"> <img src="../assets/images/faces/12.jpg" alt="" /> </span>
                </div>
                 <div class="flex-fill">
                     <span class="fs-14 d-block mb-1">Randy Origoan</span>
                      <span class="text-muted fs-12">randy.origoan@gmail.com</span>
                       </div> <div> <span class="badge bg-success-transparent">Cold Leads</span> </div> 
                </div> 
                </li>
                 <li> <div class="d-flex align-items-center flex-wrap">
                     <div class="me-2 lh-1"> 
                        <span class="avatar avatar-rounded bg-success-transparent"> GP </span>
                      </div> 
                      <div class="flex-fill"> 
                        <span class="fs-14 d-block mb-1">George Pieterson</span>
                         <span class="text-muted fs-12">george.pieterson@gmail.com</span> 
                     </div> 
                     <div> <span class="badge bg-danger-transparent">Lost Leads</span> </div>
                      </div> 
                </li> 
                <li> <div class="d-flex align-items-center flex-wrap"> 
                    <div class="me-2 lh-1">
                         <span class="avatar avatar-rounded bg-primary-transparent"> <img src="../assets/images/faces/5.jpg" alt="" /> </span>
                    </div> 
                    <div class="flex-fill"> 
                        <span class="fs-14 d-block mb-1">Kiara Advain</span> 
                        <span class="text-muted fs-12">kiaraadvain214@gmail.com</span>
                    </div> 
                    <div> <span class="badge bg-secondary-transparent">New Leads</span> </div>
                    </div>
                </li>
                <li> <div class="d-flex align-items-center flex-wrap"> 
                    <div class="me-2 lh-1">
                         <span class="avatar avatar-rounded bg-primary-transparent"> <img src="../assets/images/faces/14.jpg" alt="" /> </span>
                    </div> 
                    <div class="flex-fill"> 
                        <span class="fs-14 d-block mb-1">Jason Momoa</span> 
                        <span class="text-muted fs-12">jsonmomoa2132@gmail.com</span>
                    </div> 
                    <div> <span class="badge bg-success-transparent">Cold Leads</span> </div> 
                </div> 
                </li>
                 </ul> 
                 </div>

        </div>

    </div>
    )
}
export default Topleads;