import React, { useState, useEffect, useRef } from 'react';
import { Formik, Field, Form, ErrorMessage } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';

import axios from '../../../services/axios';
import { BASE_SERVER_URL } from '../../../constants/constants';
import { notifySuccess, notifyError } from '../../../services/notification';
import PageLayout from '../../../components/Layout/PageLayout/PageLayout';
import { RoleWrapper } from './CreateRoleStyle';
import { showLoader, hideLoader } from '../../../redux/reducers/ui/loaderSlice';
import MultiSelectComponent from '../../../components/Form/MultiSelectComponent';
import CheckPermission from '../../../components/UI/CheckPermission';
import { UPDATE_ROLE } from '../../../constants/permission';

function CreateRole() {
  const { id } = useParams();
  const [permissions, setPermissions] = useState([]);
  const [pending, setPending] = useState(false);
  const [initialValues, setInitialValues] = useState({
    roleName: '',
    permissions: [],
  });
  const navigate = useNavigate();
  const formikRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchUserRoles() {
      try {
        dispatch(showLoader());
        const { data } = await axios.get(`${BASE_SERVER_URL}/permissions`);
        setPermissions(data.items);
        dispatch(hideLoader());
      } catch (error) {
        dispatch(hideLoader());
        notifyError('Error while fetching user roles');
      }
    }
    fetchUserRoles();
  }, [dispatch]);

  useEffect(() => {
    async function fetchUserRole() {
      if (id) {
        try {
          dispatch(showLoader());
          const response = await axios.get(`${BASE_SERVER_URL}/roles/${id}`);
          setInitialValues({ ...response.data });
          dispatch(hideLoader());
        } catch (error) {
          dispatch(hideLoader());
          notifyError('Error while fetching advertiser personal details');
        }
      }
    }
    fetchUserRole();
  }, [id, dispatch]);

  const onSubmit = (values) => {
    setPending(true);
    dispatch(showLoader());
    const baseUrl = `${BASE_SERVER_URL}/roles`;
    const url = id ? `${baseUrl}/${id}` : `${baseUrl}`;
    const method = id ? 'put' : 'post';
    const message = id ? 'updated' : 'created';
    axios({
      method: method,
      url: url,
      data: {
        kind: 'traklead.UserRole',
        ...values,
      },
    })
      .then((response) => {
        dispatch(hideLoader());
        setPending(false);
        notifySuccess(`Role ${message} successfully`);
        setTimeout(() => {
          navigate('/roles');
        }, 100);
      })
      .catch((error) => {
        dispatch(hideLoader());
        setPending(false);
        notifyError(
          `Error while ${id ? 'updating' : 'creating'} role! ${
            error.response.data.message
          }`
        );
      });
  };

  const validationSchema = Yup.object({
    roleName: Yup.string()
      .min(2, 'Minimum should be 2 characters')
      .required('Please enter Role Name'),
    permissions: Yup.array().min(1, 'Please select permissions'),
  });

  return (
    <PageLayout>
      <RoleWrapper className="form-wrapper">
        <div className="header bg-white py-2 rounded">
          <div className="container-fluid px-1">
            <div className="row">
              {/* <SidebarLink /> */}
              <div className="col-md-8 right-container offset-md-2">
                <div className="tab-content rounded">
                  <div className="tab-pane fade rounded show active px-4">
                    <h4 className="mb-4">Create Role</h4>
                    <Formik
                      innerRef={formikRef}
                      enableReinitialize={true}
                      initialValues={initialValues}
                      validationSchema={validationSchema}
                      onSubmit={onSubmit}
                    >
                      {({
                        setFieldValue,
                        values,
                        setFieldTouched,
                        errors,
                        touched,
                      }) => {
                        return (
                          <Form>
                            <div className="row">
                              <div className="col-md-12 mb-2">
                                <label className="fancy">
                                  Role Name<span className="redstar">*</span>
                                </label>
                                <Field
                                  type="text"
                                  className="form-control"
                                  name="roleName"
                                />
                                <ErrorMessage name="roleName">
                                  {(errorMsg) => (
                                    <div className="error">{errorMsg}</div>
                                  )}
                                </ErrorMessage>
                              </div>

                              <div className="col-md-12 mb-2">
                                <label className="fancy">
                                  Permissions<span className="redstar">*</span>
                                </label>

                                <MultiSelectComponent
                                  options={permissions}
                                  name="permissions"
                                  value={values.permissions}
                                  onChange={setFieldValue}
                                  onBlur={setFieldTouched}
                                  error={errors.permissions}
                                  touched={touched.permissions}
                                />
                              </div>
                            </div>
                            <CheckPermission permission={UPDATE_ROLE}>
                              <div className="row mt-4">
                                <div className="col-md-12 text-right">
                                  <button
                                    disabled={pending}
                                    type="submit"
                                    className="btn-info btn-save mr-2"
                                  >
                                    {id ? 'Update' : 'Create'}
                                  </button>
                                </div>
                              </div>
                            </CheckPermission>
                          </Form>
                        );
                      }}
                    </Formik>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RoleWrapper>
    </PageLayout>
  );
}

export default CreateRole;
