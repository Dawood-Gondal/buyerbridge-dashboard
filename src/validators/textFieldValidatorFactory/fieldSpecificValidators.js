import lengthValidator from '@/validators/granular/lengthValidator';

const defaultValidator = (field, content, availableChannels) => {
    const validationObject = {};

    availableChannels.forEach(channel => {
        Object.assign(validationObject, { [channel]: lengthValidator(field, content, channel) });
    });

    return validationObject;
};

const primaryTextValidation = (field, content, availableChannels) => defaultValidator(field, content, availableChannels);
const descriptionValidation = (field, content, availableChannels) => defaultValidator(field, content, availableChannels);
const headlineValidation = (field, content, availableChannels) => defaultValidator(field, content, availableChannels);

export {
    primaryTextValidation,
    descriptionValidation,
    headlineValidation
};
