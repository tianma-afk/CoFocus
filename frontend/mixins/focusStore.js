export default {
	data() {
		return {
			focusStats: {
				single: {
					days: 12,
					counts: 45,
					totalDuration: 1350,
					history: [
						{ date: '2026-05-13', duration: 25 },
						{ date: '2026-05-12', duration: 50 },
						{ date: '2026-05-11', duration: 25 },
						{ date: '2026-05-10', duration: 75 }
					]
				},
				double: {
					days: 8,
					counts: 20,
					totalDuration: 600,
					history: [
						{ date: '2026-05-13', duration: 30 },
						{ date: '2026-05-12', duration: 45 },
						{ date: '2026-05-10', duration: 30 }
					]
				}
			}
		}
	},
	methods: {
		getFocusStats(mode) {
			return this.focusStats[mode] || this.focusStats.single
		},
		addFocusRecord(mode, duration) {
			const stats = this.focusStats[mode]
			const today = new Date().toISOString().split('T')[0]
			
			if (stats.history.length > 0 && stats.history[0].date === today) {
				stats.history[0].duration += duration
			} else {
				stats.history.unshift({ date: today, duration })
			}
			
			stats.counts++
			stats.totalDuration += duration
			
			const uniqueDays = new Set(stats.history.map(h => h.date)).size
			stats.days = uniqueDays
		}
	}
}
