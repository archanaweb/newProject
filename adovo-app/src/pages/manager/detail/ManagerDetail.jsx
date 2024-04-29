import React from 'react'

import PageLayout from '../../../components/Layout/PageLayout/PageLayout';
import PersonalDetail from './partial/PersonalDetail';
import { DetailWrapper } from "./ManagerDetailStyle";

function ManagerDetail() {
    return (
        <PageLayout>
            <DetailWrapper className="row">
                <div className="col-lg-6">
                <PersonalDetail />                
                </div>                
            </DetailWrapper>
        </PageLayout>
    )
}

export default ManagerDetail
