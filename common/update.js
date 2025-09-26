/*
该文件负责app更新
第一步
*/
import base from './base.js'

const update = {
	AndroidCheckUpdate:() => {
		if(!base.appBaseInfo.isInternet){
			return false;
		}
		const _this = this;
		uni.request({
			url: base.appUpdateInfo.furl+'?fxmmc='+base.appUpdateInfo.fxmmc,
			method: 'GET',
			data: {},
			success: res => {
				if (res.data.fversion > base.appUpdateInfo.fversion) {
					uni.showModal({
						title: 'APP有新版本啦~',
						content:'有新的版本发布，快下载体验更多功能吧！',
						cancelColor:'#999999',
						confirmText:'立即更新',
						confirmColor:'#000000',
						success: function (info) {
							if (info.confirm) {
								update.downApp(res.data.furl)
							} else if (info.cancel) {
								
							}
						}
					})

				}
			}
		});
	},
	downApp: furl => {
		var dtask = plus.downloader.createDownload(
			furl, {},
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
}

//输出更新
export default update;