import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

import {ChartWrapper} from './ChartActivityStyle';

const options = {
    chart: {
        height: 295,
        type: "line",
        stacked: !1,
        toolbar: {
            show: !1
        }
    },
    stroke: {
        width: [0, 2, 4],
        curve: "smooth"
    },
    plotOptions: {
        bar: {
            columnWidth: "30%"
        }
    },
    colors: ["#5b73e8", "#dfe2e6", "#f1b44c"],
    series: [{
        name: "Desktops",
        type: "column",
        data: [23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 30]
    }, {
        name: "Laptops",
        type: "area",
        data: [44, 55, 41, 67, 22, 43, 21, 41, 56, 27, 43]
    }, {
        name: "Tablets",
        type: "line",
        data: [30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 39]
    }],
    fill: {
        opacity: [.85, .25, 1],
        gradient: {
            inverseColors: !1,
            shade: "light",
            type: "vertical",
            opacityFrom: .85,
            opacityTo: .55,
            stops: [0, 100, 100, 100]
        }
    },
    labels: ["01/01/2003", "02/01/2003", "03/01/2003", "04/01/2003", "05/01/2003", "06/01/2003", "07/01/2003", "08/01/2003", "09/01/2003", "10/01/2003", "11/01/2003"],
    markers: {
        size: 0
    },
    xaxis: {
        type: "datetime"
    },
    yaxis: {
        title: {
            text: "Points"
        }
    },
    tooltip: {
        shared: !0,
        intersect: !1,
        y: {
            formatter: function(e) {
                return void 0 !== e ? e.toFixed(0) + " points" : e
            }
        }
    },
    grid: {
        borderColor: "#f1f1f1"
    }
}

const ChartActivity = () => {
    return ( 

        <ChartWrapper className="col-lg-12 p-0">
            <div className="card equalHeight-1 bg-shadow mb-14">
                <div className="card-body p-0">
                    <h5 className="card-title my-2 py-2 px-3">Total Orders(Last 10 days)
                    </h5>
                    <div className="mt-1 pl-3 pb-4">
                        <ul className="list-inline main-chart mb-0">
                            <li className="list-inline-item chart-border-left me-0 border-0">
                                <h3 className="text-primary font-size-15">$<span data-plugin="counterup">2,371</span><span className="text-muted d-inline-block font-size-15 ml-3">Income</span></h3>
                            </li>
                            <li className="list-inline-item chart-border-left me-0">
                                <h3 className="text-primary font-size-15"><span data-plugin="counterup">258</span><span className="text-muted d-inline-block font-size-15 ml-3">Sales</span>
                                </h3>
                            </li>
                            <li className="list-inline-item chart-border-left me-0">
                                <h3 className="text-primary font-size-15"><span data-plugin="counterup">3.6</span>%<span className="text-muted d-inline-block font-size-15 ml-3">Conversation Ratio</span></h3>
                            </li>
                        </ul>
                    </div>
                    <HighchartsReact highcharts={Highcharts} options={options}/>             
                </div>
            </div>
        </ChartWrapper>
    );
}

export default ChartActivity;
