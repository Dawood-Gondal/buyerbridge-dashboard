<template>
    <div>
        <div class="text-xs-center title font-weight-light">
            {{ title }}
        </div>
        <div>
            <svg
                viewBox="0 0 2000 160"
                width="100%"
                height="100%" />
        </div>
    </div>
</template>

<script>
import * as d3 from 'd3';

export default {
    props: {
        title: {
            type: String,
        },
        status: {
            type: Number,
            validator: value => {
                return value >= 0 && value <= 100;
            }
        }
    },
    data() {
        return {
            tau: 0.25,
            background: '',
            foreground: '',
            percentText: '',
            arc: d3.arc()
                    .innerRadius(2999)
                    .outerRadius(3000)
                    .startAngle(-0.25)
        };
    },
    watch: {
        status(newVal) {
            this.changeStatus(+newVal);
            return true;
        }
    },
    mounted() {
        // if(this.status < 0) this.status = 0;
        // else if(this.status > 100) this.status = 100;
        let svg = d3.select(this.$el).select('svg'),
              g = svg.append('g').attr('transform', 'translate(1000, 3020)');

        this.background =  g.append('path')
            .datum({ endAngle: this.tau })
            .style('fill', 'none')
            .style('stroke-linecap','round')
            .style('stroke-linejoin', 'round')
            .style('stroke', '#5a9ec9')
            .style('stroke-width', '20px')
            .attr('d', this.arc);

        this.foreground = g.append('path')
            // .datum({ endAngle: this.status/100 * this.tau * 2 - this.tau })
            .datum({ endAngle: -this.tau })
            .style('fill', 'none')
            .style('stroke-linecap', 'round')
            .style('stroke-linejoin', 'round')
            .style('stroke', 'white')
            .style('stroke-width', '20px')
            .attr('id', 'text-path')
            .attr('d', this.arc);

        this.percentText = g.append('text')
            .attr('x', 8)
            .attr('dy', 48)
            .append('textPath')
            .attr('class', 'textpath')
            .attr('xlink:href', '#text-path')
            .attr('startOffset', '50%')
            .attr('text-anchor', 'end')
            .attr('class', 'display-1 font-weight-bold')
            .style('fill', 'white')
            .text(this.status+'%');

        const interval = d3.interval(() => {
                this.changeStatus(+this.status);
                interval.stop();
            }, 100);
    },
    methods: {
        changeStatus(newVal) {
            this.foreground.transition()
                .duration(750)
                .attrTween('d', this.arcTween(newVal/100 * this.tau * 2 - this.tau));
        },
        arcTween(newAngle) {
            return (d) => {
                const interpolate = d3.interpolate(d.endAngle, newAngle);
                return (t) => {
                    d.endAngle = interpolate(t);
                    return this.arc(d);
                };
            };
        }
    }
};
</script>

