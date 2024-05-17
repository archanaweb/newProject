import React, { useEffect, useState } from "react";

import TopFilter from "./filter/TopFilter";
import ActionFilter from "./filter/ActionFilter";
import PublisherTable from "./table/PublisherTable";
import {PublisherList} from "./PublishersStyle";
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";
import PublisherForm from "./add/Form";
import PageHeader from "../../../components/Layout/PageLayout/PageHeader/PageHeader";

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
        {/* <h3 className="py-3 px-2 h6 text-primary bg-white "><i className="fa-solid fa-user-group"></i> Publishers</h3> */}
            <PublisherList className="row m-0">
        <PageHeader title='Publisher' />
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow list list_box">
                        <div className="card-body p-2 py-3 main-content">
                            <TopFilter setOpenModal={setOpenModal}  openModal={openModal}/>
                            <PublisherTable setOpenModal={setOpenModal}/>
                        </div>
                    </div>
                </div>
            </PublisherList>
        </PageLayout>
        <div className="backdrop" onClick={()=> setOpenModal(false)}></div>
        <PublisherForm openModal={openModal} setOpenModal={setOpenModal}/>
     </>
    );
}

export default Publishers;