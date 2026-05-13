<template>
	<view class="page login-page">
		<login-card
			:email="email"
			:code="code"
			@update-email="updateEmail"
			@update-code="updateCode"
			@submit="handleSubmit"
		/>
	</view>
</template>

<script>
import LoginCard from '../login/LoginCard.vue'
export default {
	components: { LoginCard },
	data() {
		return {
			email: '',
			code: ''
		}
	},
	methods: {
		updateEmail(value) {
			this.email = value
		},
		updateCode(value) {
			this.code = value
		},
		handleSubmit() {
			if (!this.email || !this.email.trim()) {
				uni.showToast({
					title: '请输入邮箱',
					icon: 'none',
					duration: 2000
				})
				return
			}
			if (!this.code || !this.code.trim()) {
				uni.showToast({
					title: '请输入验证码',
					icon: 'none',
					duration: 2000
				})
				return
			}
			uni.navigateTo({
				url: '/pages/main/index'
			})
		}
	}
}
</script>

<style lang="scss" src="../index/index.scss"></style>
