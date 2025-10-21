<template>
    <div class="gradient-container">
        <div
            v-if="type !== 'solid'"
            class="gradient gradient-m-t"
            :style="pointsStyle"
            @click="pointsContainerClick">
            <div
                :ref="reference"
                class="gradient-slider-container">
                <GradientPoint
                    v-for="(point, index) in points"
                    :key="index"
                    :active-point-index="activePointIndex"
                    :index="index"
                    :point="point"
                    :width="width"
                    :positions="positions"
                    :change-active-point-index="changeActivePointIndex"
                    :update-gradient-left="updateGradientLeft"
                    :remove-point="removePoint" />
            </div>
        </div>
        <div
            v-show="type === 'linear'"
            class="gradient-degrees-options"
            :style="{width: type === 'linear' ? '60px' : '0px',
                     marginLeft: type === 'linear' ? '20px' : '0px'}">
            <div
                class="gradient-degrees"
                @mousedown="mouseEvents"
                @click="onClickGradientDegree">
                <div
                    class="gradient-degree-center"
                    :style="degreesStyle">
                    <div class="gradient-degree-pointer" />
                </div>
            </div>
        </div>
    </div>
</template>

<script src="./script.js" />
