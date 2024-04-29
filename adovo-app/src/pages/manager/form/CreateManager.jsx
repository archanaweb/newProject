import React from 'react';

import PageLayout from '../../../components/Layout/PageLayout/PageLayout';
import PersonalDetail from './partial/PersonalDetail';
import { ManagerWrapper } from './CreateManagerStyle';

function CreateManager() {
    return (
        <PageLayout>
            <ManagerWrapper className="form-wrapper">

                <div className="header bg-white py-2 rounded">
                    <div className="container-fluid px-1">
                        <div className="row">                        
                            <div className="col-md-8 right-container offset-md-2">                             
                                <div className="tab-content rounded">                                
                                    <PersonalDetail />
                                </div> 
                            </div>
                        </div>
                                            
                    </div>
                </div> 

            </ManagerWrapper>
        </PageLayout>
    )
}

export default CreateManager
