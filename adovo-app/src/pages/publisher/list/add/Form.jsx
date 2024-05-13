import React, { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { personalDetailInitialValues } from "../../publisherConfig";
import {
  hideLoader,
  showLoader,
} from "../../../../redux/reducers/ui/loaderSlice";
import { fetchDropdowndPublishers } from "../../../../redux/reducers/publisher/publisherSlice";
import { notifyError, notifySuccess } from "../../../../services/notification";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import TextError from "../../../../components/Form/TextError";
import axios from "../../../../services/axios";
import { BASE_SERVER_URL } from "../../../../constants/constants";
import countries from "../../../../services/country";
import ManagerDropdown from "../../../../components/Form/ManagerDropdown";
import SelectComponent from "../../../../components/Form/SelectComponent";

function PublisherForm({ openModal, setOpenModal }) {
  const [pending, setPending] = useState(false);
  const [initialValues, setInitialValues] = useState(personalDetailInitialValues);
  const formikRef = useRef(null);
  const dispatch = useDispatch();

  const submitForm = (values) => {
    setPending(true);
    dispatch(showLoader());
    const baseUrl = `${BASE_SERVER_URL}/publishers`;
    const message = "created";
    axios({
      method: "post",
      url: baseUrl,
      data: {
        kind: "traklead.PublisherBasicDetail",
        ...values,
      },
    })
      .then((response) => {
        dispatch(hideLoader());
        setPending(false);
        notifySuccess(`Publisher ${message} successfully`);
        dispatch(fetchDropdowndPublishers());
        setInitialValues(initialValues);
        setOpenModal(false)
      })
      .catch((error) => {
        dispatch(hideLoader());
        setPending(false);
        notifyError(`Error while ${message} publisher!`);
      });
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Please enter email"),
    name: Yup.string()
      .min(2, "Minimum should be 2 characters")
      .required("Please enter company name"),
    status: Yup.string().required("Please select status"),
    country: Yup.string().required("Please enter country"),
    referenceId: Yup.string().required("Please enter reference id"),
  });

  const [isChecked, setIsChecked] = useState(false);
  const handleCheckboxChange = (event) => {
    if (event.target.checked) {
      setIsChecked(true);
    } else {
      setIsChecked(false);
    }
  };
  return (
    <>
      <div className={!openModal ? "addModal" : "addModal openModal"}>
        <div className="modal-header d-flex justify-content-between align-items-center p-0 py-2">
          <h3 className="h6 text-dark mb-0">ADD PUBLISHER</h3>
          <div className="closeButton" onClick={() => setOpenModal(false)}>
            <i className="fa-solid fa-xmark text-dark"></i>
          </div>
        </div>
        <div className="pt-4">
          <p className="">Basic Information</p>
          <Formik
            innerRef={formikRef}
            enableReinitialize={true}
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={submitForm}
          >
            {({ setFieldValue, values, setFieldTouched, errors, touched }) => {
              return (
                <Form className="addForm">
                  <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                    <div className="form-group">
                      <label className="fancy">
                        Email<span className="redstar">*</span>
                      </label>
                      <Field
                        type="text"
                        className="form-control"
                        name="email"
                        placeholder="Enter your email"
                      />
                      <ErrorMessage name="email" component={TextError} />
                    </div>
                    <div className="form-group">
                      <label className="fancy">
                        Full Name<span className="redstar">*</span>
                      </label>
                      <Field
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Enter your full name"
                        className="form-control"
                        required
                      />
                      <ErrorMessage name="name" component={TextError} />
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                    <div className="form-group">
                      <label className="fancy">
                        Status<span className="redstar">*</span>
                      </label>
                      <SelectComponent
                        options={[
                          { value: "", label: "Select Status" },
                          { value: "ACTIVE", label: "Active" },
                          { value: "PENDING", label: "Pending" },
                          { value: "DISABLED", label: "Disabled" },
                          { value: "REJECTED", label: "Rejected" },
                          { value: "BANNED", label: "Banned" },
                        ]}
                        name="status"
                        value={values.status}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.status}
                        touched={touched.status}
                      />
                    </div>
                    <div className="form-group">
                      <label className="fancy">
                        Country<span className="redstar">*</span>
                      </label>
                      <SelectComponent
                        options={countries}
                        name="country"
                        value={values.country}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.country}
                        touched={touched.country}
                      />
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                    <div className="form-group">
                      <label htmlFor="companyName">Company Name (Optional)</label>
                      <Field
                        type="text"
                        className="form-control"
                        id="companyName"
                        name="companyName"
                        placeholder="Company name"
                      />
                    </div>
                  </div>
                  <div className="form-group mb-3">
                    <label className="fancy">
                      Referance Id<span className="redstar">*</span>
                    </label>
                    <Field
                      type="text"
                      className="form-control"
                      id="ReferanceId"
                      name="referenceId"
                      placeholder="Referance Id"
                    />
                  </div>

                  <div className="d-flex justify-content-start align-items-center gap-1 mb-2">
                    <Field
                      type="checkbox"
                      id="advance"
                      name="advance"
                      value="Advance"
                      checked={isChecked}
                      onChange={handleCheckboxChange}
                    />
                    <label htmlFor="advance">Advance</label>
                  </div>
                  {isChecked && (
                    <div>
                      <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                        <div className="form-group">
                          <label htmlFor="password">Password (Optinal)</label>
                          <Field
                            name="password"
                            type="password"
                            className="form-control"
                            id="password"
                            placeholder="Enter password"
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="confirmPassword">
                            Confirm Password (Optinal)
                          </label>
                          <Field
                            name="confirmPassword"
                            type="password"
                            className="form-control"
                            id="confirmPassword"
                            placeholder="Confirm password"
                          />
                        </div>
                      </div>
                      <div className="form-group mb-3">
                        <label htmlFor="manager">Manager (Optinal)</label>
                        <ManagerDropdown
                          name="managerId"
                          value={values.managerId}
                          onChange={setFieldValue}
                          onBlur={setFieldTouched}
                          error={errors.managerId}
                          touched={touched.managerId}
                        />
                      </div>
                      <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                        <div className="form-group">
                          <label htmlFor="contact">Phone (Optinal)</label>
                          <Field
                            name="phone"
                            type="text"
                            className="form-control"
                            id="phone"
                            placeholder="Phone Number"
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="skype">Skype (Optinal)</label>
                          <Field
                            name="skype"
                            type="text"
                            className="form-control"
                            id="skype"
                            placeholder=""
                          />
                        </div>
                      </div>
                      <div className="form-group mb-3">
                        <label htmlFor="address">Address (Optinal)</label>
                        <Field
                          type="text"
                          className="form-control"
                          id="address"
                          name="address"
                          placeholder="Your Address"
                        />
                      </div>
                      <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                        <div className="form-group">
                          <label htmlFor="city">City (Optinal)</label>
                          <Field
                            type="text"
                            className="form-control"
                            name="city"
                            id="city"
                            placeholder=""
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="state">State (Optinal)</label>
                          <Field
                            type="text"
                            className="form-control"
                            name="state"
                            id="state"
                            placeholder=""
                          />
                        </div>
                      </div>
                      <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                        <div className="form-group">
                          <label htmlFor="zipcode">Zip code (Optinal)</label>
                          <Field
                            type="text"
                            className="form-control"
                            name="zipcode"
                            id="zipcode"
                            placeholder=""
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="tags">Tags (Optinal)</label>
                          <Field
                            type="text"
                            className="form-control"
                            name="tags"
                            id="tags"
                            placeholder=""
                          />
                        </div>
                      </div>
                      <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                        <div className="form-group">
                          <label htmlFor="username">Username (Optinal)</label>
                          <Field
                            type="text"
                            className="form-control"
                            name="username"
                            id="username"
                            placeholder=""
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="taxId">Tax Id (Optinal)</label>
                          <Field
                            type="text"
                            className="form-control"
                            name="taxId"
                            id="taxId"
                            placeholder=""
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label htmlFor="notes">Notes (Optinal)</label>
                        <Field
                          type="textarea"
                          className="form-control"
                          name="notes"
                          id="notes"
                          placeholder="Enter notes"
                        />
                        <p>
                          <small>
                            The content will not be displayed to publisher
                          </small>
                        </p>
                      </div>
                      <hr />
                      <div className="d-flex justify-content-start align-items-center gap-1 mb-2">
                        <Field type="checkbox" id="notify" name="notifyByEmail" />
                        <label htmlFor="notifyByEmail">Notify this user by email</label>
                      </div>
                    </div>
                  )}
                  <div className="pt-3 text-left">
                    <button
                      className="p-2 px-4 border rounded bg-primary btn text-white"
                      type="submit"
                    >
                      Create
                    </button>
                  </div>
                </Form>
              );
            }}
          </Formik>
        </div>
      </div>
    </>
  );
}

export default PublisherForm;
