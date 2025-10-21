export const capitalizeAndSwapFB = (string) => {
    if (string === 'facebook'){
        return 'Meta'
    } else {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
}