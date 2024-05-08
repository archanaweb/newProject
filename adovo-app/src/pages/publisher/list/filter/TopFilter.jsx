import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Select from 'react-select';

import countries from "../../../../services/country";
import {
    setStatusFilterValue,
    setCountryFilterValue,
    setManagerFilterValue
} from "../../../../redux/reducers/publisher/publisherSlice";
import { CREATE_PUBLISHER } from "../../../../constants/permission";
import CheckPermission from "../../../../components/UI/CheckPermission";
import { Link } from "react-router-dom";
import ActionFilter from "./ActionFilter";
import SearchList from "../../../../components/SearchFilterDropdown/SearchList";

const options = [
    { value: 'ACTIVE', label: 'Active' },
    { value: 'INACTIVE', label: 'Inactive' },
    { value: 'PENDING', label: 'Pending' },
  ];
  const customStyles = {
    control: (provided, state) => ({
      ...provided,
    //   border: state.isFocused ? '2px solid #5e9fff' : '1px solid #ccc',
      boxShadow: state.isFocused ? '0 0 0 2px rgba(94, 159, 255, 0.3)' : 'none',
      '&:hover': {
        borderColor: '#5e9fff',
      },
      fontSize: '13px', // Custom font size
      width: '100%',
    }),
    menu: (provided, state) => ({
        ...provided,
        width: '200px',
        fontSize: '13px',
        right: 0, // Custom width for the dropdown menu
      }),
    // You can customize other parts of the component similarly
  };

const TopFilter  = ({openModal,setOpenModal}) => {
    const [showSearchBox, setShowSearchBox] =  useState(false)
    const statusFilterValue = useSelector(state => state.publisher.statusFilterValue);
    const countryFilterValue = useSelector(state => state.publisher.countryFilterValue);
    const managerFilterValue = useSelector(state => state.publisher.managerFilterValue);
    const dispatch = useDispatch();
    const users = useSelector(state => state.userDetail.dropdownUsers);
    useEffect(()=> {
        console.log('openModal', openModal)
    }, [openModal])
    
    return (      
        <div className="topFilter pt-3">
            <div className="row align-items-center m-0">
                <div className="col-lg-12">
                    <div className="d-flex align-items-center justify-content-end">
                        <div className="col-md-4 p-0">
                            <ActionFilter />
                        </div>
                        <div className="col-md-8">
                            <div className="d-flex align-items-center justify-content-end gap-2">
                            <CheckPermission permission={CREATE_PUBLISHER}>
                                <button className="btnaddPublisher btn-link rounded text-white" onClick={()=> setOpenModal(true)}>
                                <i className="fa-solid fa-user-plus"></i> Add Publisher
                                </button>
                            </CheckPermission>
                                <Select
                                    value={statusFilterValue}
                                    onChange={(e) => dispatch(setStatusFilterValue({status: e.target.value}))}
                                    options={options}
                                    placeholder="All Status"
                                    styles={customStyles}
                                />
                                <Select
                                    value={managerFilterValue}
                                    onChange={(e) => dispatch(setManagerFilterValue({manager: e.target.value}))}
                                    options={users? users: null}
                                    placeholder="All Manager"
                                    styles={customStyles}
                                />
                                {/* <select name="pub_status" value={managerFilterValue} onChange={(e) => dispatch(setManagerFilterValue({manager: e.target.value}))} className="form-control selectConrol">
                                    <option value="">All Manager</option>
                                    {users? users.map(item => <option key={item.value} value={item.value}>{item.label}</option>): null}
                                </select>  
                                 */}
                                {/* <select name="pub_status" value={countryFilterValue} onChange={(e) => dispatch(setCountryFilterValue({country: e.target.value}))} className="form-control selectConrol">
                                    <option value="">All Country</option>
                                    {countries.map(country => <option key={country.key} value={country.key}>{country.label}</option>)}
                                </select> */}
                                <Select
                                    value={countryFilterValue}
                                    onChange={(e) => dispatch(setCountryFilterValue({country: e.target.value}))}
                                    options={countries? countries: null}
                                    placeholder="All Country"
                                    styles={customStyles}
                                />
                            </div>
                        </div>
                    </div>                      
                </div>
                {/* <div className="col-lg-3 col-sm-12 text-right p-0">
                    <form method="get" className="ClickForm" action="#">
                        <input type="search" name="OfferStr" placeholder="Search Company Email or Id"/>
                        <button type="submit"><i className="las la-search"></i></button>
                    </form>
                </div> */}
            </div>   
            <div className="row">
                <div className="col-lg-12">
                    <div className="managerSearch relative px-2">
                        <button onClick={()=> setShowSearchBox(!showSearchBox)} className="search_btn"> <span>Manager All </span><i className="fa-regular fa-user"></i></button>
                        {showSearchBox && <SearchList />}
                    </div>  
                </div>  
            </div>       
        </div>                        
    );
}

export default TopFilter;