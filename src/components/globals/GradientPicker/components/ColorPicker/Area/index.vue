<template>
    <div class="picker-area">
        <GradientPoints
            v-if="isGradient"
            :type="type"
            :reference="reference"
            :degree="degree"
            :points="points"
            :active-point-index="activePointIndex"
            :change-active-point-index="changeActivePointIndex"
            :change-gradient-control="changeGradientControl"
            :update-gradient-left="updateGradientLeft"
            :add-point="addPoint"
            :remove-point="removePoint" />

        <Picker
            :red="red"
            :green="green"
            :blue="blue"
            :hue="hue"
            :saturation="saturation"
            :value="value"
            :update-color="updateColor" />


        <div class="preview">
            <Preview
                :type="type"
                :red="red"
                :green="green"
                :blue="blue"
                :alpha="alpha"
                :is-gradient="isGradient"
                :points="points"
                :gradient-degree="degree"
                :gradient-type="type" />

            <div class="color-hue-alpha">
                <Hue
                    :hue="hue"
                    :saturation="saturation"
                    :value="value"
                    :update-color="updateColor" />
                <Alpha
                    :alpha="alpha"
                    :red="red"
                    :green="green"
                    :blue="blue"
                    :update-color="updateColor" />
            </div>
        </div>
    </div>
</template>

<script src="./script.js" />
