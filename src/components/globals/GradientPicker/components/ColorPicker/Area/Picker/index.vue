<template>
    <div
        ref="pickerAreaRef"
        class="picking-area"
        :style="pickerStyle"
        @mousedown="mouseEvents">
        <div class="picking-area-overlay1">
            <div class="picking-area-overlay2">
                <div
                    class="picker-pointer"
                    :style="pointerStyle" />
            </div>
        </div>
    </div>
</template>

<script src="./script.js" />
