import React, { useState, useEffect } from "react";
import { BASE_SERVER_URL } from '../../../constants/constants';
import { notifyError } from '../../../services/notification';
import axios from '../../../services/axios';
import { Link } from "react-router-dom";

const ConversionStat  = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      fetchTodayConversionCount();
      const interval = setInterval(() => {
        fetchTodayConversionCount();
      }, 60*1000); 

      // Clear the interval when the component unmounts to prevent memory leaks
      return () => clearInterval(interval);
    }, []);

    const fetchTodayConversionCount = async () => {
      try {
        const response = await axios.get(`${BASE_SERVER_URL}/report/count/today-conversions`);
        if (response.status !== 200) {
          notifyError("Error while fetching today's click count");
        }
        setCount(response.data.count);
      } catch (error) {
        console.log(error)
        notifyError("Error while fetching today's click count");
      }
    };
    return (
        <div className="col-xl-3 col-md-6 statsCard pl-0">
            <div className="card">
              <div className="card-body">
              <h4 className="h6 text-dark font-weight-bold">Conversions</h4>
                <div className="d-flex align-items-center">
                  <div className="flex-grow-1 overflow-hidden">
                    <p className="title text-muted text-truncate mb-0"> Today</p>
                  </div>
                  {/* <div className="flex-shrink-0 statsUp">
                    <h5 className="text-success fs-14 mb-0">
                      <i className="las la-arrow-up"></i> +16.24 %
                    </h5>                      
                  </div> */}
                </div>
                <div className="d-flex align-items-center justify-content-between mt-3 border-bottom">
                  <div className="cardFooter">
                    <h4 className="fs-22 fw-semibold ff-secondary mb-0">
                      <span className="counter-value">
                        {count}                               
                      </span>
                    </h4>
                    {/* <Link className="text-decoration-underline" to="/transactions/conversions">
                      View Conversions
                    </Link> */}
                  </div>
                  <div className="flex-shrink-0 statsUp">
                    <h5 className="text-success fs-14 mb-0"> +16.24 %
                    </h5>                      
                  </div>
                  {/* <div className="avatar-sm flex-shrink-0">
                    <span className="avatar-title bg-soft-info rounded fs-3">
                      <i className="las la-bullhorn text-Info"></i>
                    </span>
                  </div> */}
                </div>
              </div>
            </div>
        </div>
    );
}

export default ConversionStat;