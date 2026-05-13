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
		<focus-mode-card :mode="mode" />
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
		<bottom-nav 
			:mode="mode" 
			:visible="!isRunning" 
			current="focus"
		/>
	</view>
</template>

<script>
import FocusHero from '../focus/FocusHero.vue'
import FocusModeCard from '../focus/FocusModeCard.vue'
import FocusOverlays from '../focus/FocusOverlays.vue'
import BottomNav from '../../components/BottomNav.vue'

export default {
	components: {
		FocusHero,
		FocusModeCard,
		FocusOverlays,
		BottomNav
	},
	data() {
		return {
			mode: 'single',
			selectedTime: 25,
			showTimePicker: false,
			isRunning: false,
			showGraceCancel: false,
			isPaused: false,
			showStopConfirm: false,
			timeOptions: Array.from({ length: 29 }, (item, index) => 10 + index * 5)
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
			this.mode = this.mode === 'single' ? 'double' : 'single'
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
		},
		expireGrace() {
			this.showGraceCancel = false
		},
		cancelWithinGrace() {
			this.isRunning = false
			this.showGraceCancel = false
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
		}
	}
}
</script>

<style lang="scss" src="../index/index.scss"></style>
