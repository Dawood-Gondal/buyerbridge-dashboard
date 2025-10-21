import getInitialData from './getInitialData';
import mutations from './mutations';
import actions from './actions';
import getters from './getters';

const initialData = getInitialData();

export default {
    namespaced: true,
    state: {
        attribution: initialData.attribution,
        campaigns: initialData.campaigns,
        campaignsSelected: initialData.campaignsSelected,
        campaignsLoading: false,
        offlineEvents: [],
        offlineEventsLoading: false,
        offlineEventsCurrent: [],
        offlineEventsCurrentLoading: false,
        offlineEventsError: null,
        dealerInsightsError: null,
        metricsTotals: null,
        metricsTotalsLoading: false,
        metricsIntervals: [],
        metricsIntervalsLoading: false,
        metricsCampaigns: [],
        metricsCampaignsLoading: false,
        metricsInventory: [],
        metricsInventoryLoading: false,
        metricsTotalsComparison: null,
        metricsTotalsComparisonLoading: false,
        metricsTotalsPrevious90Days: null,
        metricsTotalsPrevious90DaysLoading: false,
        metricsTotalsPreviousMonth: null,
        metricsTotalsPreviousMonthLoading: false,
    },
    getters,
    actions,
    mutations
};
