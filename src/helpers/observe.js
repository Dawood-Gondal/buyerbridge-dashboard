const observe = (target, options = {}) => {
    return new Promise(resolve => {

        const fn = (entries) => entries.forEach(el => {
            if (el.isIntersecting && el.intersectionRatio >= 0.1) {
                observer.unobserve(target);
                resolve();
            }
        });

        const observer = new IntersectionObserver(fn, {
            threshold: 0.1,
            ...options
        });

        observer.observe(target);
    });
}

export default observe;