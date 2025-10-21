export const allStorage = (prefix) => {

    const items = [],
    keys = Object.keys(localStorage),
    i = keys.length;

    while ( i-- ) {
        items.push({
            key: keys[i],
            item: localStorage.getItem(keys[i])
        });
    }

    if (!prefix) {
        return items;
    }

    return items.filter(item => item.startsWith(prefix));
};
