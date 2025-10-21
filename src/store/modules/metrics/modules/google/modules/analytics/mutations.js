import mutationTypes from '@/store/mutation-types';
import removeNamespace from '@/helpers/removeNamespace';

const _mutationTypes = removeNamespace('metrics/google/analytics/', mutationTypes);

export default {
    [_mutationTypes.SET_GA_CHANNELS](state, channels) {
        state.channels = channels;
    },
    [_mutationTypes.SET_GA_METRICS](state, metrics) {
        state.metrics = metrics;
    },
    [_mutationTypes.SET_GA_METRICS_LOADING](state, isLoading) {
        state.metricsLoading = isLoading;
    },
    [_mutationTypes.SET_GA_METRICS_LOADING_ERROR](state, error) {
        state.metricsLoadingError = error;
    },
    [_mutationTypes.SET_GA_METRICS_COMPARISON](state, metrics) {
        state.metricsComparison = metrics;
    },
    [_mutationTypes.SET_GA_METRICS_COMPARISON_LOADING](state, isLoading) {
        state.metricsComparisonLoading = isLoading;
    },
    [_mutationTypes.SET_GA_METRICS_LOADING_ERROR](state, error) {
        state.metricsLoadingError = error;
    },
    [_mutationTypes.SET_GA_METRICS_PREVIOUS_90_DAYS](state, metrics) {
        state.metricsPrevious90Days = metrics;
    },
    [_mutationTypes.SET_GA_METRICS_PREVIOUS_90_DAYS_LOADING](state, isLoading) {
        state.metricsPrevious90DaysLoading = isLoading;
    },
    [_mutationTypes.SET_GA_METRICS_PREVIOUS_MONTH](state, metrics) {
        state.metricsPreviousMonth = metrics;
    },
    [_mutationTypes.SET_GA_METRICS_PREVIOUS_MONTH_LOADING](state, isLoading) {
        state.metricsPreviousMonthLoading = isLoading;
    },
};