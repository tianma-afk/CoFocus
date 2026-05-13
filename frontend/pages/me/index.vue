<template>
	<view class="page">
		<profile-card :mode="mode" />
		<bottom-nav 
			:mode="mode" 
			visible
			current="me"
		/>
	</view>
</template>

<script>
import ProfileCard from '../me/ProfileCard.vue'
import BottomNav from '../../components/BottomNav.vue'
export default {
	components: { ProfileCard, BottomNav },
	data() {
		return {
			mode: 'single'
		}
	}
}
</script>

<style lang="scss" src="../index/index.scss"></style>
