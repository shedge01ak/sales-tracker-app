function Dealstatistics(){
    return(
        <div className="col-xl-12">
            <div className="card custom-card">
            <div class="card-header justify-content-between"> 
                <div class="card-title"> Deals Statistics </div>
                 <div class="d-flex flex-wrap gap-2">
                     <div> <input class="form-control form-control-sm" type="text" placeholder="Search Here" aria-label=".form-control-sm example" /> </div>
                    <div class="dropdown">
                         <a href="javascript:void(0);" class="btn btn-primary btn-sm btn-wave waves-effect waves-light" data-bs-toggle="dropdown" aria-expanded="false"> Sort By
                            <i class="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i> </a>
                            <ul class="dropdown-menu" role="menu">
                                <li><a class="dropdown-item" href="javascript:void(0);">New</a></li>
                                <li><a class="dropdown-item" href="javascript:void(0);">Popular</a></li>
                                <li><a class="dropdown-item" href="javascript:void(0);">Relevant</a></li>
                            </ul> 
                    </div> 
                </div> 
            </div>
           
            <div class="card-body p-0">
             <div class="table-responsive">
              <table class="table text-nowrap table-hover"> 
              <thead><tr><th scope="row" class="ps-4">
              <input class="form-check-input" type="checkbox" id="checkboxNoLabel1" value="" aria-label="..." /></th>
              <th scope="col">Lead Name</th><th scope="col">Category</th>
              <th scope="col">Email ID</th>
              <th scope="col">Status</th>
              <th scope="col">Phone</th>
              <th scope="col">Action</th>
              </tr> </thead> <tbody><tr>
              <th scope="row" class="ps-4">
              <input class="form-check-input" type="checkbox" id="checkboxNoLabel2" value="" aria-label="..." /></th>
              <td>
               <div class="d-flex align-items-center"> 
               <span class="avatar avatar-sm me-2 avatar-rounded">
                <img src="../assets/images/faces/4.jpg" alt="img" /> </span>
                Mayor Kelly 
                </div> </td>
                <td>Manufacture</td>
                <td>mayorkelly@gmail.com</td>
                <td> <span class="badge bg-info-transparent">Hot Leads</span> </td>
                <td>(555)-43556</td><td> <div class="hstack gap-2 fs-15"> <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-success-light rounded-circle"><i class="ri-phone-line"></i></a>
                 <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-primary-light rounded-circle">
                 <i class="ri-edit-line"></i></a> 
                 <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle">
                 <i class="ri-delete-bin-line"></i></a>
              </div> </td></tr>
              <tr><th scope="row" class="ps-4"><input class="form-check-input" type="checkbox" id="checkboxNoLabel13" value="" aria-label="..." checked="" /></th>
              <td> <div class="d-flex align-items-center"> <span class="avatar avatar-sm me-2 avatar-rounded"> <img src="../assets/images/faces/15.jpg" alt="img" /> </span>Andrew Garfield </div> </td>
              <td>Development</td><td>andrewgarfield@gmail.com</td>
              <td> <span class="badge bg-primary-transparent">New Lead</span> </td>
              <td>(555)-23526</td>
              <td> <div class="hstack gap-2 fs-15"> <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-success-light rounded-circle"><i class="ri-phone-line"></i></a>
               <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i class="ri-edit-line"></i></a> 
               <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i class="ri-delete-bin-line"></i></a> 
               </div> </td></tr>
               <tr><th scope="row" class="ps-4"><input class="form-check-input" type="checkbox" id="checkboxNoLabel4" value="" aria-label="..." /></th>
               <td> <div class="d-flex align-items-center"> <span class="avatar avatar-sm me-2 avatar-rounded"> <img src="../assets/images/faces/11.jpg" alt="img" /> </span>Simon Cowel </div> </td>
               <td>Service</td>
               <td>simoncowel234@gmail.com</td>
               <td> <span class="badge bg-danger-transparent">Lost Lead</span> </td>
               <td>(555)-25262</td>
               <td> <div class="hstack gap-2 fs-15"> <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-success-light rounded-circle"><i class="ri-phone-line"></i></a>
                <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i class="ri-edit-line"></i></a> 
                <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i class="ri-delete-bin-line"></i></a>
              </div> </td></tr>
                <tr><th scope="row" class="ps-4"><input class="form-check-input" type="checkbox" id="checkboxNoLabel5" value="" aria-label="..." checked="" /></th>
                <td> <div class="d-flex align-items-center"> <span class="avatar avatar-sm me-2 avatar-rounded"> <img src="../assets/images/faces/8.jpg" alt="img" /> </span>Mirinda Hers </div> </td>
                <td>Marketing</td>
                <td>mirindahers@gmail.com</td>
                <td> <span class="badge bg-warning-transparent">Warm Lead</span> </td>
                <td>(555)-66955</td>
                <td> <div class="hstack gap-2 fs-15"> <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-success-light rounded-circle"><i class="ri-phone-line"></i></a>
                 <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i class="ri-edit-line"></i></a>
                 <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i class="ri-delete-bin-line"></i></a>
                  </div> </td></tr>
                  <tr><th scope="row" class="ps-4"><input class="form-check-input" type="checkbox" id="checkboxNoLabel3" value="" aria-label="..." checked="" /></th>
                  <td> <div class="d-flex align-items-center"> <span class="avatar avatar-sm me-2 avatar-rounded"> <img src="../assets/images/faces/9.jpg" alt="img" /> </span>Jacob Smith </div> </td>
                  <td>Social Plataform</td>
                  <td>jacobsmith@gmail.com</td>
                  <td> <span class="badge bg-success-transparent">Cold Lead</span> </td>
                  <td>(555)-14692</td>
                  <td> <div class="hstack gap-2 fs-15">
                  <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-success-light rounded-circle"><i class="ri-phone-line"></i></a> 
                  <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i class="ri-edit-line"></i></a> 
                  <a aria-label="anchor" href="javascript:void(0);" class="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i class="ri-delete-bin-line"></i></a>
                   </div> </td></tr> 
                   </tbody>
                   </table>
                    </div>
             </div>
            <div class="card-footer border-top-0"> 
                <div class="d-flex align-items-center"> 
                    <div> Showing 5 Entries <i class="bi bi-arrow-right ms-2"></i> </div>
                     <div class="ms-auto"> <nav aria-label="Page navigation" class="pagination-style-4"> 
                        <ul class="pagination mb-0">
                             <li class="page-item disabled"> <a class="page-link" href="javascript:void(0);"> Prev </a> </li>
                              <li class="page-item active"><a class="page-link" href="javascript:void(0);">1</a></li> 
                              <li class="page-item"><a class="page-link" href="javascript:void(0);">2</a></li>
                              <li class="page-item"> <a class="page-link text-primary" href="javascript:void(0);"> next </a> </li>
                        </ul> </nav> 
                    </div> 
                    </div> 
                    </div>

            </div>
        </div>
    )
}
export default Dealstatistics;