import { primaryTextValidation, headlineValidation, descriptionValidation } from '@/validators/textFieldValidatorFactory/fieldSpecificValidators';
import { primaryText, headline, description } from '@/components/ad-studio/store/constants';

export default (field, content, availableChannels) => {
    switch(field) {
        case primaryText:
            return primaryTextValidation(field, content, availableChannels);
        case description:
            return descriptionValidation(field, content, availableChannels);
        case headline:
            return headlineValidation(field, content, availableChannels);
        default:
            return true;
    }
};
