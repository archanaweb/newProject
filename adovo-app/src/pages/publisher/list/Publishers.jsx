import React, { useEffect, useState } from "react";

import TopFilter from "./filter/TopFilter";
import ActionFilter from "./filter/ActionFilter";
import PublisherTable from "./table/PublisherTable";
import {PublisherList} from "./PublishersStyle";
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";

const Publishers  = () => {
    const [openModal, setOpenModal] = useState(false)

    useEffect(()=> {
        if(openModal){
            document.body.classList.add('opened_modal');
        } else {
            document.body.classList.remove('opened_modal');
          }
          return () => {
            document.body.classList.remove('opened_modal');
          };
    },[openModal])
    return (
        <>
        <PageLayout>
        <h3 className="p-1 h6 text-primary"><i className="fa-solid fa-user-group"></i> Publishers</h3>
            <PublisherList className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list">
                        <div className="card-body p-0">
                            <TopFilter setOpenModal={setOpenModal}  openModal={openModal}/>
                            <PublisherTable />
                        </div>
                    </div>
                </div>
            </PublisherList>
        </PageLayout>
        <div className="backdrop" onClick={()=> setOpenModal(false)}></div>
         <div className={!openModal ? "addModal" :  "addModal openModal"}>
         <div className="modal-header d-flex justify-content-between align-items-center">
             <h3>ADD</h3>
             <div className="closeButton" onClick={()=> setOpenModal(false)}><i className="fa-solid fa-xmark"></i></div>
         </div>
     </div>
     </>
    );
}

export default Publishers;