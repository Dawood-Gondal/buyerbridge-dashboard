import { METRICS_GA_STORAGE_KEY } from '@/helpers/storageKeys';

const getLocalData = () => {
    const currentSettingsJson = localStorage.getItem(METRICS_GA_STORAGE_KEY);
    return currentSettingsJson ? JSON.parse(currentSettingsJson) : null;
};

const getInitialData = () => ({
    ...getLocalData()
});

export default getInitialData;