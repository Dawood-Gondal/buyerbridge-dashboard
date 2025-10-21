<template>
    <div class="stats-element">
        <div>
            <span class="text-uppercase">{{ title }}</span>
            <h4
                :class="['font-weight-medium-bold', metric === 0 ? 'text--green' : 'text--red', title === 'TOTAL DEALERS' ? 'light-blue--text' : '']">
                {{ metric }}
            </h4>
        </div>
    </div>
</template>

<script>
    export default {
        props: {
            metric: {
                type: Number,
                default: 0,
                required: false
            },
            title: {
                type: String,
                default: '--',
                required: true
            },
        },
    };
</script>

<style lang="scss" scoped>

    .text--green {
        color: $green;
    }

    .text--red {
        color: $carnation;
    }

    .stats-element {
        text-align: center;
        padding: 25px 0;
    }

    span {
        color: $light-grey-title;
    }

    h4 {
        font-size: 36px;
        line-height: 34px;

        @media (min-width: 960px) and (max-width: 1200px){
            font-size: 28px;
        }
        text-decoration: underline;
    }

    h5 {
        font-size: 28px;
        line-height: 30px;
    }
</style>
