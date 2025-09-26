<template>
	<view class="content">
		<uni-list>
			<uni-list-item 
				v-for="(item,index) in pagedata" 
				:title="item.fname" 
				clickable
				showArrow
				:thumb="api+item.fIcon"
				thumb-size="lg" 
				@click="gotoList(item.fname,item.id,item.fhref)" />
		</uni-list>
	</view>
</template>

<script>
	import base from '../../common/base.js'
	export default {
		data() {
			return {
				api:base.api,
				pagedata:[]
			}
		},
		onReady() {
			plus.navigator.closeSplashscreen();
		},
		onLoad(option) {
			var that = this;
				console.log(this.api)
			base.getdata(base.api+"findCacheMenu",function(res){
				that.pagedata = res.data.childer;
				console.log(that.pagedata)
			},{
				pid: option.fid
			})
		},
		methods: {
			gotoList(name,id,furl){
				if(furl.indexOf("listNav") != -1){
					uni.navigateTo({
						url:'../list/index?fname='+name+'&fid='+id
					})
				}else{
					uni.navigateTo({
						url:'../temp/index?furl='+furl
					})
				}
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
		width:100%;
		height: 100%;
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
