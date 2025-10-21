<template>
    <fragment>
        <Area
            :red="colorRed"
            :green="colorGreen"
            :blue="colorBlue"
            :alpha="colorAlpha"
            :hue="colorHue"
            :saturation="colorSaturation"
            :value="colorValue"
            :update-color="updateColor"
            :is-gradient="false" />

        <Preview
            :red="colorRed"
            :green="colorGreen"
            :blue="colorBlue"
            :alpha="colorAlpha"
            :update-color="updateColor" />
    </fragment>
</template>

<script src="./script.js" />
