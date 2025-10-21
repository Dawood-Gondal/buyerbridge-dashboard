<template>
    <fragment>
        <GradientControls
            :type="gradientType"
            :degree="gradientDegree"
            :change-gradient-control="changeGradientControl" />

        <Area
            :reference="reference"
            :red="colorRed"
            :green="colorGreen"
            :blue="colorBlue"
            :alpha="colorAlpha"
            :hue="colorHue"
            :saturation="colorSaturation"
            :value="colorValue"
            :update-color="updateColor"
            :is-gradient="true"
            :type="gradientType"
            :degree="gradientDegree"
            :points="gradientPoints"
            :active-point-index="activePointIndex"
            :change-gradient-control="changeGradientControl"
            :change-active-point-index="changeActivePointIndex"
            :update-gradient-left="updateGradientLeft"
            :add-point="addPoint"
            :remove-point="removePoint" />

        <Preview
            :red="colorRed"
            :green="colorGreen"
            :blue="colorBlue"
            :alpha="colorAlpha"
            :update-color="updateColor" />
    </fragment>
</template>

<script src="./script.js" />
