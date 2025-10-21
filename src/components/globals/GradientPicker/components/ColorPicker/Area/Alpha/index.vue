<template>
    <div
        class="alpha"
        @mousedown="mouseEvents">
        <div
            class="gradient"
            :style="style" />
        <div class="alpha-area">
            <div
                ref="alphaMaskRef"
                class="alpha-mask">
                <div
                    class="picker-pointer"
                    :style="pointerStyle" />
            </div>
        </div>
    </div>
</template>

<script src="./script.js" />
