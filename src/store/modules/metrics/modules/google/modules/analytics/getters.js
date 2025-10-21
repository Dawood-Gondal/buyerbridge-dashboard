import formatGoogleData from '@/apis/google/formatGoogleData';

const metricsTotalsFormatted = (state) => {
    if (state.metricsTotals == null) {
        return null;
    }

    return formatGoogleData(state.metricsTotals);
};

const metricsTotalsPreviousMonthFormatted = (state) => {
    if (state.metricsTotalsPreviousMonth == null) {
        return null;
    }

    return formatGoogleData(state.metricsTotalsPreviousMonth);
};

const metricsTotalsPrevious90DaysFormatted = (state) => {
    if (state.metricsTotalsPrevious90Days == null) {
        return null;
    }

    return formatGoogleData(state.metricsTotalsPrevious90Days);
};


const metricsIntervalsFormatted = (state) => {
    if (!state.metricsIntervals.length) {
        return [];
    }

    const formatter = (data) => formatGoogleData(data);

    return state.metricsIntervals.map(formatter);

};

const metricsCampaignsFormatted = (state) => {
    if (!state.metricsCampaigns.length) {
        return [];
    }

    const formatter = (data) => formatGoogleData(data);

    return state.metricsCampaigns.map(formatter);
};



const metricsTotalsComparisonFormatted = (state) => {
    if (state.metricsTotalsComparison == null) {
        return null;
    }

    return formatGoogleData(state.metricsTotalsComparison);
};


/**
 * Determines if the current dealer is eligible to retrieve insights
 *
 * @returns Boolean
 */
const eligibleForMetrics = (state, getters, rootState, rootGetters) => {

    return (
        rootGetters.dealerHasFeatures(['facebook_ad_account']) &&
        !!rootGetters.dealerFacebookAdAccount
    );
};

/**
 * Determines if metrics are available
 *
 * @returns Boolean
 */
const hasMetrics = (state) => {
    return state.metricsTotals !== null;
};

/**
 * Determines if any tracked metrics are loading
 */
 const metricsLoading = (state) => {
    return (
        state.metricsTotalsLoading ||
        state.metricsTotalsComparisonLoading ||
        state.metricsTotalsPreviousMonthLoading ||
        state.metricsTotalsPrevious90DaysLoading
    );
};

export default {
    eligibleForMetrics,
    hasMetrics,
    metricsTotalsFormatted,
    metricsTotalsPreviousMonthFormatted,
    metricsTotalsPrevious90DaysFormatted,
    metricsIntervalsFormatted,
    metricsCampaignsFormatted,
    metricsTotalsComparisonFormatted,
    metricsLoading
};