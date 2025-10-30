function Recentactivity(){
    return(
        <div className="col-xxl-3">
            <div className="card custom-card">
                <div className="card-header justify-content-between">
                    <div className="card-title">Recent activity</div>
                    <div class="dropdown"> 
                        <a href="javascript:void(0);" className="p-2 fs-12 text-muted" data-bs-toggle="dropdown" aria-expanded="false">
                             View All<i class="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i> </a>
                              <ul class="dropdown-menu" role="menu">
                                <li><a class="dropdown-item" href="javascript:void(0);">Today</a></li>
                                <li><a class="dropdown-item" href="javascript:void(0);">This Week</a></li>
                                <li><a class="dropdown-item" href="javascript:void(0);">Last Week</a></li> 
                            </ul> 
                    </div>
                    
                </div>
                <div class="card-body">
                 <div> <ul class="list-unstyled mb-0 crm-recent-activity"> 
                        <li class="crm-recent-activity-content">
                    <div class="d-flex align-items-top">
                     <div class="me-3"> <span class="avatar avatar-sm">
                      <img src="../assets/images/faces/1.jpg" alt="" /> </span> </div>
                       <div class="crm-timeline-content">
                        <span>Update of calendar events &amp;</span>
                        <span><a href="javascript:void(0);" class="text-primary"> Added new events in next week.</a></span> </div> 
                        <div class="flex-fill text-end"> <span class="d-block text-muted fs-11 op-7">4:45PM</span> </div> 
                    </div> 
                    </li>
                     <li class="crm-recent-activity-content"> 
                     <div class="d-flex align-items-top"> 
                     <div class="me-3"> <span class="avatar avatar-sm bg-success"> SW </span> </div>
                      <div class="crm-timeline-content"> 
                      <span>New theme for <span class="text-secondary">Spruko Website</span> completed</span>
                       <span class="d-block fs-12 text-muted">Lorem ipsum, dolor sit amet.</span> </div>
                        <div class="flex-fill text-end"> 
                            <span class="d-block text-muted fs-11 op-7">3 hrs</span> </div> 
                     </div>
                      </li>
                       <li class="crm-recent-activity-content"> 
                        <div class="d-flex align-items-top"> 
                            <div class="me-3">
                                 <span class="avatar avatar-sm"> <img src="../assets/images/faces/13.jpg" alt="" /> </span> </div>
                                  <div class="crm-timeline-content"> <span>Created a <span class="text-success">New Task</span> today <span class="avatar avatar-xs bg-purple-transparent avatar-rounded ms-1"><i class="ri-add-fill text-purple fs-12"></i></span></span> </div> 
                                  <div class="flex-fill text-end"> <span class="d-block text-muted fs-11 op-7">22 hrs</span> </div>
                                </div> 
                                </li> 
                                <li class="crm-recent-activity-content">
                                     <div class="d-flex align-items-top"> 
                                        <div class="me-3"> <span class="avatar avatar-sm"> <img src="../assets/images/faces/3.jpg" alt="" /> </span> </div> 
                                        <div class="crm-timeline-content">
                                             <span>New member <span class="badge bg-pink-transparent">@andreas gurrero</span> added today to AI Summit.</span> </div>
                                            <div class="flex-fill text-end"> <span class="d-block text-muted fs-11 op-7">Today</span> </div>
                                             </div> 
                                             </li>
                                            <li class="crm-recent-activity-content"> 
                                                <div class="d-flex align-items-top">
                                                     <div class="me-3">
                                                         <span class="avatar avatar-sm"> <img src="../assets/images/faces/9.jpg" alt="" /> </span> </div> 
                                                         <div class="crm-timeline-content"> <span>32 New people joined summit.</span> </div>
                                                          <div class="flex-fill text-end"> <span class="d-block text-muted fs-11 op-7">22 hrs</span> </div>
                                                           </div>
                                                            </li>
                                                             <li class="crm-recent-activity-content">
                                                                 <div class="d-flex align-items-top">
                                                                     <div class="me-3"> <span class="avatar avatar-sm bg-danger"> NT </span> </div>
                                                                      <div class="crm-timeline-content"> 
                                                                        <span>Neon Tarly added <span class="text-info">Robert Bright</span> to AI summit project.</span> </div>
                                                                         <div class="flex-fill text-end">
                                                                             <span class="d-block text-muted fs-11 op-7">12 hrs</span> </div> 
                                                                             </div> 
                                                                             </li>
                                                                              <li class="crm-recent-activity-content">
                                                                                 <div class="d-flex align-items-top">
                                                                                     <div class="me-3"> <span class="avatar avatar-sm"> <img src="../assets/images/faces/4.jpg" alt="" /> </span> </div>
                                                                                      <div class="crm-timeline-content">
                                                                                         <span>Replied to new support request <i class="ri-checkbox-circle-line text-success fs-16 align-middle"></i></span> </div> 
                                                                                         <div class="flex-fill text-end"> 
                                                                                            <span class="d-block text-muted fs-11 op-7">4 hrs</span> </div> 
                                                                                            </div>
                                                                                             </li>
                                                                                              </ul> 
                                                                                              </div> 
                                                                                              </div>
            </div>
        </div>
    )
}
export default Recentactivity;