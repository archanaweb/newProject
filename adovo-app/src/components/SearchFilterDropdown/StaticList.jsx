import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { SearchFilter } from './SearchFilterStyle';

function StaticList({
  title,
  options,
  dynamicValue,
  action,
  actionPayloadKey,
  close,
  selectedOptions,
}) {
  const [filterData, setFilterData] = useState(selectedOptions);
  const dispatch = useDispatch();
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setFilterData([...filterData, value]);
      console.log(filterData);
    } else {
      setFilterData(filterData.filter((item) => item !== value));
    }
  };

  const handleClick = (e) => {
    console.log('data', filterData);
    const payload = {};
    payload[actionPayloadKey] = filterData;
    dispatch(action(payload));
    close();
  };

  useEffect(() => {
    console.log('Hi', filterData);
  }, [filterData]);

  function closeModal() {
    close();
  }

  function clearFilter() {
    setFilterData([]);
    const payload = {};
    payload[actionPayloadKey] = [];
    dispatch(action(payload));
  }

  return (
    <SearchFilter>
      <div className="searchfilterbox">
        <div className="searchTitle">
          <i className="fa-solid fa-arrow-left" onClick={closeModal}></i>
          <span>{title}</span>
          <i className="fa-solid fa-xmark" onClick={closeModal}></i>
        </div>
        {dynamicValue && (
          <div className="searchInput">
            <input type="text" placeholder="Search..." />
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
        )}
        <div className="pe-1">
          <div className="searchList pb-0">
            {options.map((item, i) => (
              <div className="listItem" key={i}>
                <input
                  type="checkbox"
                  name="filterData"
                  value={item.value + ''}
                  onChange={handleCheckboxChange}
                  checked={filterData && filterData.includes(item.value + '')}
                />
                <label htmlFor="filterData">
                  <p className="mb-0">{item.value}</p>
                </label>
              </div>
            ))}
          </div>
        </div>
        <div className="searchFilterBtns py-2">
          <div className="d-flex justify-content-center gap-2">
            <button className="filter-btn apply-btn" onClick={handleClick}>
              Apply
            </button>
            <button className="filter-btn" onClick={clearFilter}>
              Clear
            </button>
          </div>
        </div>
      </div>
    </SearchFilter>
  );
}

export default StaticList;
