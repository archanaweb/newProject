import React from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { Formik, Field, Form, ErrorMessage } from 'formik';

const Description = ({description, title, helperText}) => {
    return (
        <div className="col-md-12 mb-2">
            <div className='multipleDesc'>
                <Tabs>
                    <TabList>
                        <Tab>English</Tab>
                        <Tab>Spanish</Tab>
                        <Tab>Russian</Tab>
                        <Tab>Georgian</Tab>
                        <Tab>Vietnamese</Tab>
                        <Tab>Malay</Tab>
                        <Tab>Portuguese</Tab>
                    </TabList>

                    <TabPanel>      
                        <label className="fancy">{title}</label>                                      
                        <Field name={`${description}.english`} as="textarea" className="form-control" />                                        
                    </TabPanel>
                    <TabPanel>
                        <label className="fancy">{title}</label> 
                        <Field name={`${description}.spanish`} as="textarea" className="form-control" />                                        
                    </TabPanel>
                    <TabPanel>
                        <label className="fancy">{title}</label> 
                        <Field name={`${description}.russian`} as="textarea" className="form-control" />                                        
                    </TabPanel>
                    <TabPanel>
                        <label className="fancy">{title}</label> 
                        <Field name={`${description}.georgian`} as="textarea" className="form-control" />                                        
                    </TabPanel>
                    <TabPanel>
                        <label className="fancy">{title}</label> 
                        <Field name={`${description}.vietnamese`} as="textarea" className="form-control" />                                        
                    </TabPanel>
                    <TabPanel>
                        <label className="fancy">{title}</label> 
                        <Field name={`${description}.malay`} as="textarea" className="form-control" />                                        
                    </TabPanel>
                    <TabPanel>
                        <label className="fancy">{title}</label> 
                        <Field name={`${description}.portuguese`} as="textarea" className="form-control" />                                        
                    </TabPanel>                                            
                </Tabs>
            </div>
            <p className="m-0 help mt-2">{helperText}</p>
        </div>
    )
}

export default Description;
