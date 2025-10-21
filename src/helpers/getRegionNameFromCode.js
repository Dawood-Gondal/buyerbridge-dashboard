import usStates from '@/data/regions/us.json';


const getRegionNameFromCode = (country, code) => {
    if (country === 'US') {
        return usStates[code] || null;
    }

    return null;
}

export default getRegionNameFromCode;