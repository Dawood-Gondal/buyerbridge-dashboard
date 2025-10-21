import mutations from './mutations';
import actions from './actions';
import getters from './getters';

export default {
    namespaced: true,
    state: {
        metrics: null,
        metricsLoading: false,
        metricsLoadingError: null,
        channels: [],
        metricsComparison: null,
        metricsComparisonLoading: false,
        metricsPrevious90Days: null,
        metricsPrevious90DaysLoading: false,
        metricsPreviousMonth: null,
        metricsPreviousMonthLoading: false,
    },
    getters,
    actions,
    mutations
};
