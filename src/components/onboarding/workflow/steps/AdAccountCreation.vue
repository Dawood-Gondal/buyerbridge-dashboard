<template>
    <div>
        <div>
            Ad Account Creation
        </div>
        <div class="layout align-center">
            <a
                href="#"
                @click.prevent="$store.dispatch('goToPreviousStep')">
                back
            </a>
            <styled-button
                @click="$store.dispatch('goToNextStep')">
                CONTINUE
            </styled-button>
        </div>
    </div>
</template>

<script>
import StyledButton from '../../../globals/StyledButton';

export default {
    components: {
        StyledButton,
    },
    data() {
      return {};
    }
};
</script>
