<template>
    <div class="chart">
        <div
            v-for="({ label, color, value, width }, index) in activeItems"
            :key="label"
            class="chart-item"
            :style="{ width }">
            <label><span>{{ label }}</span></label>
            <div
                :style="{ backgroundColor: color }"
                @click="$emit('click', index)">
                <span>{{ value }}</span>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        items: {
            type: Array,
            default() {
                return [];
            },
        }
    },
    computed: {
        sum() {
            return this.items.reduce((total, item) => {
                return total + item.value;
            }, 0);
        },
        activeItems() {
            return this.items.map(item => {
                const ratio = item.value / this.sum;
                item.width = (ratio * 100) + '%';
                return item;
            });
        }
    }
};
</script>

<style lang="scss" scoped>
.chart {
    display: table;
    width: 100%;
}

.chart-item {
    display: table-cell;
    label {
        font-size: 10px;
        text-transform: uppercase;
        display: block;
        padding: 0 5px 10px 5px;
    }
    div {
        color: $white;
        font-weight: 600;
        font-size: 18px;
        padding: 10px 15px;
        position: relative;
        &:hover {
            cursor: pointer;
            &::after {
                opacity: 0.15;
            }
        }
        &::after {
            content: '';
            opacity: 0;
            position: absolute;
            z-index: 1;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            transition: opacity 0.3s ease-in-out;
            background-color: $black;
        }
        span {
            z-index: 2;
            position: relative;
        }
    }
}
</style>