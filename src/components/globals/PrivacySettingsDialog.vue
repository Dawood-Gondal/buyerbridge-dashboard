<template>
    <styled-slideout
        :width="950"
        :value="value"
        @input="$emit('input', $event)">
        <div class="pa-5">
            <event-flow-plus-banner slim />
        </div>
    </styled-slideout>
</template>

<script>
import StyledSlideout from '@/components/globals/StyledSlideout';
import EventFlowPlusBanner from '@/components/onboarding/workflow/steps/EventFlowPlusBanner';

export default {
    components: {
        StyledSlideout,
        EventFlowPlusBanner
    },
    props: {
        value: {
            type: Boolean,
            default: false
        }
    }
};
</script>
