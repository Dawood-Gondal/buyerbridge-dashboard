import mutationTypes from '@/store/mutation-types';
import removeNamespace from '@/helpers/removeNamespace';
import getDealerMetrics from '@/apis/google/getDealerMetrics';

const _mutationTypes = removeNamespace('metrics/google/analytics/', mutationTypes);

const setChannels = ({ commit }, channels) => {
    commit(_mutationTypes.SET_GA_CHANNELS, channels);
};

const getMetrics = async(config) => {
    return await getDealerMetrics(config);
};

const updateMetrics = async({ commit, state, rootState }) => {

    try {

        if (state.channels.length === 0) {
            return;
        }

        commit(_mutationTypes.SET_GA_METRICS_LOADING, true);

        const data = await getMetrics({
            dealerId: rootState.dealer.currentDealerId,
            dateRange: rootState.metrics.dateRange,
            interval: rootState.metrics.interval,
            channels: state.channels,
        });

        const frozenData = Object.freeze(data);

        commit(_mutationTypes.SET_GA_METRICS, frozenData);
    } finally {
        commit(_mutationTypes.SET_GA_METRICS_LOADING, false);
    }
};

const updateMetricsComparison = async({ commit, state, rootState }) => {
    try {
        if (state.channels.length == 0) {
            return;
        }

        commit(_mutationTypes.SET_GA_METRICS_COMPARISON_LOADING, true);

        const data = await getMetrics({
            dealerId: rootState.dealer.currentDealerId,
            dateRange: rootState.metrics.dateRangeComparison,
            interval: rootState.metrics.interval,
            channels: state.channels,
        });

        const frozenData = Object.freeze(data);

        commit(_mutationTypes.SET_GA_METRICS_COMPARISON, frozenData);
    } finally {
        commit(_mutationTypes.SET_GA_METRICS_COMPARISON_LOADING, false);
    }
};

const updateMetricsPreviousMonth = async({ commit, state, rootState, rootGetters }) => {
    try {

        if (state.channels.length == 0) {
            return;
        }

        commit(_mutationTypes.SET_GA_METRICS_PREVIOUS_MONTH_LOADING, true);

        const data = await getMetrics({
            dealerId: rootState.dealer.currentDealerId,
            dateRange: rootGetters['metrics/dateRangePreviousMonth'],
            interval: rootState.metrics.interval,
            channels: state.channels,
        });

        const frozenData = Object.freeze(data);

        commit(_mutationTypes.SET_GA_METRICS_PREVIOUS_MONTH, frozenData);
    } finally {
        commit(_mutationTypes.SET_GA_METRICS_PREVIOUS_MONTH_LOADING, false);
    }
};

const updateMetricsPrevious90Days = async({ commit, state, rootState, rootGetters }) => {
    try {

        if (state.channels.length == 0) {
            return;
        }

        commit(_mutationTypes.SET_GA_METRICS_PREVIOUS_90_DAYS_LOADING, true);

        const data = await getMetrics({
            dealerId: rootState.dealer.currentDealerId,
            dateRange: rootGetters['metrics/dateRangePrevious90Days'],
            interval: rootState.metrics.interval,
            channels: state.channels,
        });

        const frozenData = Object.freeze(data);

        commit(_mutationTypes.SET_GA_METRICS_PREVIOUS_90_DAYS, frozenData);
    } finally {
        commit(_mutationTypes.SET_GA_METRICS_PREVIOUS_90_DAYS_LOADING, false);
    }
};

const updateAllMetrics = async({ dispatch, commit }) => {
    try {
        commit(_mutationTypes.SET_GA_METRICS_LOADING_ERROR, null);

        await Promise.all([
            dispatch('updateMetrics'),
            dispatch('updateMetricsComparison'),
            dispatch('updateMetricsPreviousMonth'),
            dispatch('updateMetricsPrevious90Days')
        ]);

    } catch (error) {

        console.error('Error retrieving Google Analytics Data');
        commit(_mutationTypes.SET_GA_METRICS_LOADING_ERROR, 'Error retrieving Google Analytics Data');

    }
};

export default {
    setChannels,
    updateAllMetrics,
    updateMetrics,
    updateMetricsComparison,
    updateMetricsPreviousMonth,
    updateMetricsPrevious90Days,
};
