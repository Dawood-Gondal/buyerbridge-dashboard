<!--<template>-->
    <!--<line-chart :data="dataChart" :options="{responsive: true, maintainAspectRatio: false}"></line-chart>-->
<!--</template>-->
<!--indented-->
<script>
import { Line } from 'vue-chartjs';
export default {
    extends: Line,
    props: ['data', 'options'],
    data() {
        return {
            hide: true,
        };
    },
    watch: {
        data() {
            this.render();
        },
    },
    mounted() {
        this.render();
    },
    methods: {
        render() {
            var eee = false;
            var timer;
            var chart = this;

            this.renderChart(this.data, {
                responsive: true,
                maintainAspectRatio: false,
                legend: {
                    display: false,
                },
                scaleShowVerticalLines: false,
                scales: {
                    yAxes: [
                        {
                            gridLines: {
                                borderDash: [1, 3],
                            },
                            ticks: {
                                fontColor: 'rgba(143, 158, 166, 1)',
                                fontSize: 12,
                                beginAtZero: true,
                            },
                        },
                    ],
                    xAxes: [
                        {
                            scaleFontSize: 10,
                            gridLines: {
                                display: false,
                            },
                            ticks: {
                                fontColor: 'rgba(143, 158, 166, 1)',
                                fontSize: 12,
                            },
                        },
                    ],
                },
                tooltips: {
                    enabled: false,

                    custom(tooltipModel) {
                        var tooltipEl = chart.$el.parentNode.querySelector(
                            '.tooltip'
                        );

                        if (tooltipModel.body)
                            tooltipEl.querySelector('.line-1').innerText =
                                tooltipModel.body[0].lines[0];
                        if (tooltipModel.title)
                            tooltipEl.querySelector('.line-2').innerText =
                                tooltipModel.title[0];

                        tooltipEl.style.opacity = 1;
                        tooltipEl.style.position = 'absolute';
                        tooltipEl.style.left =
                            tooltipModel.caretX -
                            tooltipModel.width / 2 +
                            13 +
                            'px';
                        tooltipEl.style.top =
                            tooltipModel.caretY -
                            tooltipModel.height +
                            10 +
                            'px';
                        tooltipEl.style.fontFamily =
                            tooltipModel._bodyFontFamily;
                        tooltipEl.style.fontSize =
                            tooltipModel.bodyFontSize + 'px';
                        tooltipEl.style.fontStyle = tooltipModel._bodyFontStyle;
                        tooltipEl.style.padding =
                            tooltipModel.yPadding +
                            'px ' +
                            tooltipModel.xPadding +
                            'px';
                        eee = true;
                    },
                },
                title: {
                    display: false,
                },

                onHover(evt, item) {
                    clearTimeout(timer);
                    if (eee && !item.length) {
                        timer = setTimeout(() => {
                            var tooltipEl = chart.$el.parentNode.querySelector(
                                '.tooltip'
                            );

                            eee = false;
                            tooltipEl.style.opacity = 0;
                            tooltipEl.style.left = '-9999px';
                        }, 0);
                    }
                },
            });
        },
    },
};
</script>
<style>
.cart-box canvas {
    min-height: 300px;
    max-height: 300px;
}
</style>
