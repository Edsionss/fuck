<script>
export default {
		data: function() {
			return {
				uploadShow:false,
				fversion: "1.0.0"//版本号
			}
		},
		onLaunch: function() {
			uni.getSystemInfo({
				success: (res) => {
					//检测当前平台，如果是安卓则启动安卓更新  
					if (res.platform == "android") {
						this.AndroidCheckUpdate();
					}
				}
			})
		},
		methods: {
			AndroidCheckUpdate: function() {
				var _this = this;
				uni.request({
					url: 'http://serve.bpsip.com/FRQSERVE/ZHZSCheckVersion?fxmmc='+_this.versionMc,
					method: 'GET',
					data: {},
					success: res => {
						if (res.data.fversion > this.fversion) {
							uni.showModal({
								title: 'APP有新版本啦~',
								content:'有新的版本发布，快下载体验更多功能吧！',
								cancelColor:'#999999',
								confirmText:'立即更新',
								confirmColor:'#000000',
								success: function (res) {
									if (res.confirm) {
										_this.downApp()
									} else if (res.cancel) {
										if (res.data.fminVersion > this.fversion) {
											plus.runtime.quit();
										}
									}
								}
							})

						}
					},
					fail: () => {},
					complete: () => {}
				});
			},
			downApp:function(){
					var dtask = plus.downloader.createDownload(
						"http://hbnp.oss-cn-shenzhen.aliyuncs.com/hnbiaopuAPK/炎陵县财税综合信息平台.apk", {},
						function(d, status) {
							//下载完成  
							if (status == 200) {
								plus.runtime.install(plus.io.convertLocalFileSystemURL(d
									.filename), {}, {}, function(error) {
									uni.showToast({
										title: '安装失败',
										mask: false,
										duration: 1500
									});
								})
							} else {
								uni.showToast({
									title: '更新失败',
									mask: false,
									duration: 1500
								});
							}
						});
					try {
						dtask.start(); // 开启下载的任务
						var prg = 0;
						var showLoading = plus.nativeUI.showWaiting(
							"正在下载"); //创建一个showWaiting对象 
						dtask.addEventListener('statechanged', function(
							task,
							status
						) {
							// 给下载任务设置一个监听 并根据状态  做操作
							switch (task.state) {
								case 1:
									showLoading.setTitle("正在下载");
									break;
								case 2:
									showLoading.setTitle("已连接到服务器");
									break;
								case 3:
									prg = parseInt(
										(parseFloat(task.downloadedSize) /
											parseFloat(task.totalSize)) *
										100
									);
									showLoading.setTitle("  正在下载" + prg + "%  ");
									break;
								case 4:
									plus.nativeUI.closeWaiting();
									//下载完成
									break;
							}
						});
					} catch (err) {
						plus.nativeUI.closeWaiting();
						uni.showToast({
							title: '更新失败-03',
							mask: false,
							duration: 1500
						});
					}
			}
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/* #ifndef APP-PLUS-NVUE */
	/*每个页面公共css */
	.upload-content{
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 100vh;
		z-index: 99;
	}
</style>
