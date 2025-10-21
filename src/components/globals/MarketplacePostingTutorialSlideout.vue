<template>
    <styled-slideout
        class="alert-slideout"
        :value="value"
        :width="700"
        @input="$emit('input', $event)">
        <!-- @todo populate this once we have the tutorial -->
        <!-- <div class="flex layout justify-center align-center lg12 md12 xs12 pt-4 section-column">
            <div class="tutorial">
                <div>
                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/a3ICNMQW7Ok"
                        title="YouTube video player"
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen />
                </div>
                <div class="flex text-xs-center mb-5 mt-5">
                    <styled-button
                        @click="onStartPosting()">
                        START POSTING
                    </styled-button>
                </div>
                <p class="tutorial-title">
                    Maecenas sed diam eget risus varius blandit sit amet.
                </p>
                <p
                    class="tutorial-desc">
                    Donec ullamcorper nulla non metus auctor fringilla. Lorem ipsum dolor<br>
                    sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis<br>
                    dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor<br>
                    fringilla. Donec sed odio dui. Vivamus sagittis lacus vel augue laoreet<br>
                    rutrum faucibus dolor auctor. Cum sociis natoque penatibus et magnis dis<br>
                    parturient montes, nascetur ridiculus mus. Curabitur blandit tempus<br>
                    porttitor. Donec id elit non mi porta gravida at eget metus. Sed posuere<br>
                    consectetur est at lobortis. Sed posuere consectetur est at<br>
                    lobortis.Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor<br>
                    auctor. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Praesent<br>
                    commodo cursus magna, vel scelerisque nisl consectetur et. Donec id elit<br>
                    non mi porta gravida at eget metus. Integer posuere erat a ante venenatis<br>
                    dapibus posuere velit aliquet. Maecenas faucibus mollis interdum.
                </p>
            </div>
        </div> -->
    </styled-slideout>
</template>

<script>
import StyledSlideout from '@/components/globals/StyledSlideout';
// import StyledButton from '@/components/globals/StyledButton';

export default {
    name: 'WatchTutorialSlideout',
    components: {
        StyledSlideout,
        //StyledButton,
    },
    props: {
        value: {
            type: Boolean,
            required: true,
        }
    },
};
</script>

<style lang="scss" scoped>

.tutorial
{
    &.all {
        background: $gray-lightshade;
    }
    .tutorial-title {
        color: $blue-primary;
        font-size: 20px;
        font-weight: 600;
        padding-left:20px;
    }
    .tutorial-desc
    {
        color: $gray-dark;
        padding-left:50px;
    }
}

</style>