import React from 'react';
import { Outlet } from 'react-router-dom';

import PageLayout from '../../../../components/Layout/PageLayout/PageLayout';
import SidebarLink from './partial/SidebarLink';

import { PublisherForm } from './CreatePublisherStyle';

const CreatePublisher = () => {
  return (
    <PageLayout>
      <PublisherForm className="form-wrapper">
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
      </PublisherForm>
    </PageLayout>
  );
};

export default CreatePublisher;
