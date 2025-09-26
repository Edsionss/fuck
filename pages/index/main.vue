<template>
	<view class="content">
	</view>
</template>

<script>
	//<web-view :src="furl" @message="getMessge"></web-view>
	export default {
		data() {
			return {
				ftitle:'',
				furl:'',
				userId:'',
				token:'',
				fxmmc:''
			}
		},
		onReady() {
			plus.navigator.closeSplashscreen();
		},
		onLoad(option) {
			this.getdata()
		},
		methods: {
			 getdata(evt) {
				 	uni.request({
				 		url:'https://113.247.221.254:8094/APP/page/findCacheMenu',
						data:{
							pid:"c0b768104612565847"
						},
						header:{
							token:"75D51144F68554AEBAEC7950CB4D12E4fa048779c0124d19aa0dbd0c35e71419",
							uid:"b00ad7e49dea406c9c6336654d5e94fb10000008"
						},
				 		dataType:'json',
				 		method:'GET',
				 		sslVerify: false,
				 		success: (res) => {
								console.log(res)
				 			
				 		},
				 		fail: (res) => {
							console.log(res)
				 		}
				 	})
			 }
		}
	}
</script>

<style>
	/* 自定义状态栏 */
	.status_bar {
	  height: 50px;
	  width: 100%;
	}
	 
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}
	.app-list{
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}
	.app-list-item{
		width: 30%;
		height: 60px;
	}
	.index-cont{
		position: fixed;
		top: 0;
		left: 0;
		bottom: 0;
		right: 0;
		background-color: #f5f5f5;
	}
	.banner{
		width: 100%;
		height: auto;
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin-top: 200rpx;
		margin-left: auto;
		margin-right: auto;
		margin-bottom: 50rpx;
	}

	.text-area {
		display: flex;
		justify-content: center;
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
	}
</style>
