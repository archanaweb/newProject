import React, {useState} from 'react';
import { useDispatch } from 'react-redux';

import Modal from '../../../../components/UI/Modal';
import { closeModal } from '../../../../redux/reducers/ui/modalSlice';
import { setSelectedClickColumnsToLocalStorage, getSelectedClickColumnsFromLocalStorage } from "../../../../services/localStorage";
import { 
    columnConfig,
    otherColumnConfig,
    financialColumns, 
    affiliateColumns,
    advertiserOfferColumns,
    technicalColumns 
} from '../conversion-config';

const getSelectedColumns = () => {
    const selectedClickColumns = getSelectedClickColumnsFromLocalStorage();
    if(selectedClickColumns) {
        const otherColums = [];
        selectedClickColumns.split(',')
            .filter(key => key && key !== '')
            .forEach(key => otherColums.push(otherColumnConfig[key]));
        return otherColums;
    }
    return [];
};

const ColumnFilter = ({setColumns}) => {
    const [selectedColumns, setSelectedColumns] = useState(getSelectedColumns());
    const dispatch = useDispatch();

    const isSelected = (accessor) => {
        const exist = selectedColumns.find(obj => obj.accessor === accessor);
        return exist ? true : false;
    }

    const onColumnSelect = (selectedColumn) => {
        if(selectedColumn.value) {
            const exist = selectedColumns.find(column => column.accessor === selectedColumn.key);
            if(!exist) {
                const updateColumns = [...selectedColumns, otherColumnConfig[selectedColumn.key]];
                setSelectedColumns(updateColumns); 
            }      
        } else {
            const updateColumns = selectedColumns.filter(column => column.accessor !== selectedColumn.key);
            setSelectedColumns(updateColumns);
        }
    }

    const onApply = () => {
        const newColumnConfig = [...columnConfig, ...selectedColumns];
        setColumns(newColumnConfig);
        const cols = selectedColumns
            .filter(col => col && col.accessor !== '')
            .map(col => col.accessor)
        setSelectedClickColumnsToLocalStorage(cols);
        dispatch(closeModal());        
    }

    const Action  = () => <>
        <button type="button" className="btn btn-blue"onClick={() => onApply()}>Apply</button>
        <button type="button" onClick={() => dispatch(closeModal())} className="btn btn-blue" data-dismiss="modal">Close</button>
    </>
    return (
        <Modal title="Select Column" action={<Action />}>
            <div className="row">
               
                <div className="col-md-3 form-group">

                    <p className="mt-2">Financial</p> 
                    {financialColumns.map(financialColumn => 
                        <div key ={financialColumn.accessor} className="custom-control custom-checkbox">
                            <input type="checkbox" defaultChecked={isSelected(financialColumn.accessor)} className="custom-control-input" id={financialColumn.accessor} name={financialColumn.accessor} onClick={(e) => onColumnSelect({key: financialColumn.accessor, value: e.target.checked})}/>
                            <label className="custom-control-label" htmlFor={financialColumn.accessor}>{financialColumn.label}</label>
                        </div> 
                    )}                      
                </div> 

                <div className="col-md-3 form-group">
                    <p>Affiliate</p>                        
                    {affiliateColumns.map(affiliateColumn => 
                        <div key ={affiliateColumn.accessor} className="custom-control custom-checkbox">
                            <input type="checkbox" defaultChecked={isSelected(affiliateColumn.accessor)} className="custom-control-input" id={affiliateColumn.accessor} name={affiliateColumn.accessor} onClick={(e) => onColumnSelect({key: affiliateColumn.accessor, value: e.target.checked})}/>
                            <label className="custom-control-label" htmlFor={affiliateColumn.accessor}>{affiliateColumn.label}</label>
                        </div> 
                    )}                    

                </div> 

                <div className="col-md-3 form-group">
                    <p>Advertiser and Offer</p> 

                    {advertiserOfferColumns.map(advertiserOfferColumn => 
                        <div key ={advertiserOfferColumn.accessor} className="custom-control custom-checkbox">
                            <input type="checkbox" defaultChecked={isSelected(advertiserOfferColumn.accessor)} className="custom-control-input" id={advertiserOfferColumn.accessor} name={advertiserOfferColumn.accessor} onClick={(e) => onColumnSelect({key: advertiserOfferColumn.accessor, value: e.target.checked})}/>
                            <label className="custom-control-label" htmlFor={advertiserOfferColumn.accessor}>{advertiserOfferColumn.label}</label>
                        </div> 
                    )}                     

                </div> 

                <div className="col-md-3 form-group">
                    <p>Technical</p> 

                    {technicalColumns.map(technicalColumn => 
                        <div key ={technicalColumn.accessor} className="custom-control custom-checkbox">
                            <input type="checkbox" defaultChecked={isSelected(technicalColumn.accessor)} className="custom-control-input" id={technicalColumn.accessor} name={technicalColumn.accessor} onClick={(e) => onColumnSelect({key: technicalColumn.accessor, value: e.target.checked})}/>
                            <label className="custom-control-label" htmlFor={technicalColumn.accessor}>{technicalColumn.label}</label>
                        </div> 
                    )} 

                </div>
            </div>
        </Modal>
    )
}

export default ColumnFilter;
