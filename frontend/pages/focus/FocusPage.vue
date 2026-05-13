<template>
	<view class="page">
		<focus-hero
			:mode="mode"
			:display-time="displayTime"
			:selected-time="selectedTime"
			:is-running="isRunning"
			:show-grace-cancel="showGraceCancel"
			@toggle-mode="toggleMode"
			@toggle-time-picker="toggleTimePicker"
			@start-focus="startFocus"
			@cancel-within-grace="cancelWithinGrace"
			@expire-grace="expireGrace"
			@request-stop="requestStop"
			@pause-focus="pauseFocus"
		/>
		<focus-overlays
			:show-time-picker="showTimePicker"
			:time-options="timeOptions"
			:selected-time="selectedTime"
			:is-paused="isPaused"
			:show-stop-confirm="showStopConfirm"
			@toggle-time-picker="toggleTimePicker"
			@select-time="selectTime"
			@resume-focus="resumeFocus"
			@close-stop-confirm="closeStopConfirm"
			@stop-focus="stopFocus"
		/>
	</view>
</template>

<script>
import FocusHero from '../focus/FocusHero.vue'
import FocusOverlays from '../focus/FocusOverlays.vue'

export default {
	components: {
		FocusHero,
		FocusOverlays
	},
	props: {
		mode: {
			type: String,
			default: 'single'
		}
	},
	data() {
		return {
			selectedTime: 25,
			showTimePicker: false,
			isRunning: false,
			showGraceCancel: false,
			isPaused: false,
			showStopConfirm: false,
			timeOptions: Array.from({ length: 29 }, (item, index) => 10 + index * 5),
			timer: null
		}
	},
	computed: {
		displayTime() {
			const minutes = this.selectedTime.toString().padStart(2, '0')
			return `${minutes}:00`
		}
	},
	methods: {
		toggleMode() {
			this.$emit('toggle-mode')
		},
		toggleTimePicker() {
			this.showTimePicker = !this.showTimePicker
		},
		selectTime(time) {
			this.selectedTime = time
			this.showTimePicker = false
		},
		startFocus() {
			this.isRunning = true
			this.showGraceCancel = true
			this.isPaused = false
			this.$emit('focus-start')
			
			setTimeout(() => {
				this.showGraceCancel = false
			}, 10000)
		},
		expireGrace() {
			this.showGraceCancel = false
		},
		cancelWithinGrace() {
			this.isRunning = false
			this.showGraceCancel = false
			if (this.timer) {
				clearTimeout(this.timer)
				this.timer = null
			}
			this.$emit('focus-end')
		},
		pauseFocus() {
			this.isPaused = true
		},
		resumeFocus() {
			this.isPaused = false
		},
		requestStop() {
			this.showStopConfirm = true
		},
		closeStopConfirm() {
			this.showStopConfirm = false
		},
		stopFocus() {
			this.isRunning = false
			this.showGraceCancel = false
			this.isPaused = false
			this.showStopConfirm = false
			if (this.timer) {
				clearTimeout(this.timer)
				this.timer = null
			}
			this.$emit('focus-end')
		},
		completeFocus() {
			this.isRunning = false
			this.isPaused = false
			this.showStopConfirm = false
			this.$emit('focus-complete', this.selectedTime)
		}
	},
	mounted() {
		this.timer = setTimeout(() => {
			if (this.isRunning && !this.isPaused) {
				this.completeFocus()
			}
		}, this.selectedTime * 60 * 1000)
	},
	beforeDestroy() {
		if (this.timer) {
			clearTimeout(this.timer)
			this.timer = null
		}
	}
}
</script>

<style lang="scss" src="../index/index.scss"></style>
