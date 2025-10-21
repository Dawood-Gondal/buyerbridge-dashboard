export const chartConfig = {
    chart: {
        id: 'vuechart-example',
        type: 'line',
        toolbar: {
            show: false
        },
        dataLabels: {
            enabled: true
        }
    },
    colors: ['#7FDDFE', '#E350B4'],
    xaxis: {
        type: 'datetime',
        //tickAmount: 3,
        labels: {
            trim: true,
            //offsetX: 10,
            style: {
                colors: '#8f9ea6'
            }
        }
    },
    grid: {
        strokeDashArray: 2
    },
    stroke: {
        width: 1
    },
    markers: {
        size: 4,
        colors: ['#FFFFFF', '#FFFFFF'],
        strokeColors: ['#7FDDFE', '#E350B4'],
        strokeWidth: 1,
        fillOpacity: 0
    },
    legend: {
        show: false
    },
    yaxis: [
        {
            decimalsInFloat: 2,
            labels: {
                style: {
                    color: '#8f9ea6'
                }
            }
        },
        {
            opposite: true,
            decimalsInFloat: 2,
            labels: {
                style: {
                    color: '#8f9ea6'
                }
            }
        }
    ]
};


export const leftOptions = [
    { text: 'Listing Views', value: 'listing_views', disabled: false },
    {
        text: 'Initial Marketplace Messages',
        value: 'initial_marketplace_messages',
        disabled: true
    },
    {
        text: 'Phone Call Clicks',
        value: 'phone_call_clicks',
        disabled: false
    },
    {
        text: 'Listing Response Rate Percentage',
        value: 'listing_response_rate',
        disabled: false
    },
    {
        text: 'Listing Response Time',
        value: 'listing_response_time_seconds',
        disabled: false
    }
];

export const rightOptions = [
    { text: 'Listing Views', value: 'listing_views', disabled: true },
    {
        text: 'Initial Marketplace Messages',
        value: 'initial_marketplace_messages',
        disabled: false
    },
    {
        text: 'Phone Call Clicks',
        value: 'phone_call_clicks',
        disabled: false
    },
    {
        text: 'Listing Response Rate Percentage',
        value: 'listing_response_rate',
        disabled: false
    },
    {
        text: 'Listing Response Time',
        value: 'listing_response_time_seconds',
        disabled: false
    }
];