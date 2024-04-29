import React from 'react';

import PageLayout from '../../components/Layout/PageLayout/PageLayout';
import {NotFoundWrapper} from './PageNotFoundStyle';


function PageNotFound() {
    return (
        <PageLayout>
            <NotFoundWrapper className="row m-0">
                <div className="col-lg-12 p-0 align-self-center text-center">
                    <h2>404 Page Not Found !</h2>
                </div>
            </NotFoundWrapper> 
        </PageLayout>
    )
}

export default PageNotFound
