<template>
    <div :class="className">
        <h3>{{ groupName }}</h3>
        <v-layout wrap>
            <v-flex class="xs2">
                <v-layout
                    wrap
                    class="ma-4">
                    <v-flex class="xs12 pa-3">
                        <data-field>
                            <template #label>
                                Status
                            </template>
                            {{ groupName }}
                        </data-field>
                    </v-flex>
                    <v-flex
                        class="xs12 pa-3">
                        <data-field>
                            <template #label>
                                Title ID
                            </template>
                            16666666666666
                        </data-field>
                    </v-flex>
                    <v-flex
                        class="xs12 pa-3">
                        <data-field>
                            <template #label>
                                Title
                            </template>
                            Copy
                        </data-field>
                    </v-flex>
                </v-layout>
            </v-flex>
            <v-flex class="xs5">
                <apexchart
                    style="width:100%"
                    type="line"
                    :options="chartOptions"
                    :series="series" />
            </v-flex>
            <v-flex
                v-if="isAllGood"
                class="xs5">
                <v-layout
                    wrap
                    class="ma-4">
                    <v-flex class="xs12 pa-3 all-good">
                        <div>All is good!</div>
                    </v-flex>
                </v-layout>
            </v-flex>
            <v-flex
                v-else
                class="xs5">
                <v-layout
                    wrap
                    class="ma-4">
                    <v-flex class="xs12 pa-3">
                        <data-field>
                            <template #label>
                                Issue:
                            </template>
                            {{ groupName }}
                        </data-field>
                    </v-flex>
                    <v-flex
                        class="xs12 pa-3">
                        <data-field>
                            <template #label>
                                Solution:
                            </template>
                            16666666666666
                        </data-field>
                    </v-flex>
                </v-layout>
            </v-flex>
        </v-layout>
    </div>
</template>


<script>
import DataField from './DataField';

export default {
    components: {
        DataField,
    },
    props: {
        groupName: {
            type: String,
        },
        dealer: {
            type: Object
        },
    },
    data() {
        return {
            loading: false,
            chartOptions: {
                xaxis: {
                    labels: {
                        show: false,
                    },
                    tooltip: {
                        enabled: false
                    }
                },
                yaxis: {
                    show: true,
                    labels: {
                        show: false,
                    },
                    tickAmount: 6,
                    min: 0,
                    max: 120,
                },
                fill: {
                    colors: undefined,
                    opacity: 0.9,
                    type: 'solid',
                    gradient: {
                        shade: 'dark',
                        type: 'horizontal',
                        shadeIntensity: 0.5,
                        gradientToColors: undefined,
                        inverseColors: true,
                        opacityFrom: 1,
                        opacityTo: 1,
                        stops: [0, 50, 100],
                        colorStops: []
                    },
                    image: {
                        src: [],
                        width: undefined,
                        height: undefined
                    },
                    pattern: {
                        style: 'verticalLines',
                        width: 6,
                        height: 6,
                        strokeWidth: 2,
                    },
                },
                annotations: {
                    yaxis: [{
                        y: 1,
                        borderColor: '#d0021b',
                        label: {
                            borderColor: undefined,
                            style: {
                                color: '#d0021b',
                            },
                            offsetX: 20,
                            text: 'Critical',
                            position: 'left',
                        }
                    }, {
                        y: 40,
                        borderColor: '#d0021b',
                        label: {
                            borderColor: undefined,
                            style: {
                                color: '#d0021b',
                            },
                            text: 'Low',
                            offsetX: 10,
                            position: 'left',
                        }
                    }, {
                        y: 100,
                        borderColor: '#a2cf75',
                        label: {
                            borderColor: undefined,
                            style: {
                                color: '#a2cf75',
                            },
                            text: 'Good',
                            offsetX: 20,
                            position: 'left',
                        }
                    }],
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 2,
                    dashArray: 0,
                }

            },
            series: [{
                name: 'Series A',
                data: [30, 40, 45, 50, 49, 60, 70, 91]
            }],
            dataLabels: {
                enabled: false
            },
            isAllGood: true,
            isDetail: true,
            className: '',
        };
    },
    watch: {
        groupName() {
            this.init();
        },
        dealer() {
            this.init();
        }
    },
    created() {

        this.init();
    },
    methods: {
        init() {
            if (this.dealer) {
                console.log('++++++++++ current ++++++++++', this.groupName, this.dealer);
                this.isAllGood = Math.random() > 0.5;
            }

            if (this.groupName) {
                this.className = 'mt-4 mb-4 pa-4 container-border';
            }
        },
    }
};
</script>

<style lang="scss" scoped>

.data-field-label {
    font-weight: bold;
}
h3 {
    font-weight: 300;
    color: black;
}

.all-good {
    display: table;
    height: 250px;
    width: 100%;
    text-align: center;
    border: 2px dashed #f69c55;

    div{
        display: table-cell;
        vertical-align: middle;
        font-size:24px;
    }
}

.container-border {
    border:1px solid #909ea7;
}
</style>
