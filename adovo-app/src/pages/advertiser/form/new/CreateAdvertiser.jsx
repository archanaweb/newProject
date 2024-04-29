import React from 'react';
import { Outlet } from 'react-router-dom';

import PageLayout from '../../../../components/Layout/PageLayout/PageLayout';
import { AdvertiserForm } from './CreateAdvertiserStyle';

const CreateAdvertiser = () => {
  return (
    <PageLayout>
      <AdvertiserForm className="form-wrapper">
        <div className="header bg-white py-2 rounded">
          <div className="container-fluid px-1">
            <div className="row">
              <div className="col-md-8 right-container offset-md-2">
                <div className="tab-content rounded">
                  <Outlet />
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdvertiserForm>
    </PageLayout>
  );
};

export default CreateAdvertiser;
