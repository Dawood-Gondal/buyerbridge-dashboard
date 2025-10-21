import cache from '@/apis/cache';
import HTTP from '@/http';
import moment from 'moment';

async function getDealerMetrics(config) {

    const cacheKey = `dealer_${JSON.stringify(config)}`;

    const cacheEntry = cache.get(cacheKey);

    if (cacheEntry) {
        return cacheEntry;
    }

    const params = {
        start_date: moment(config.dateRange.startDate).format('YYYY-MM-DD'),
        end_date: moment(config.dateRange.endDate).format('YYYY-MM-DD'),
        interval: config.interval,
        channels: config.channels
    };

    const response = await (new HTTP()).get(`/dealers/${config.dealerId}/ga/summary-report`, params);

    const data = response.data || [];

    cache.set(cacheKey, data);

    return data;
}

export default getDealerMetrics;