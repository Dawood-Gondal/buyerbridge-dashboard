<template>
    <div
        class="hue"
        @mousedown="mouseEvents">
        <div
            ref="hueRef"
            class="hue-area">
            <div
                class="picker-pointer"
                :style="pointerStyle" />
        </div>
    </div>
</template>

<script src="./script.js" />
