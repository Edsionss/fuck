import base from './base.js'

const javaScriptFn = {
	"outLogin":function(){
		base.removeLogin()
	},
	"console":function(msg){
		 console.log(msg)
	},
	"openFile":function(info){
		uni.showLoading({
			title: '正在打开文件'
		});
		if(info.furl.indexOf("pdf") == -1){
			 uni.hideLoading()
			 uni.showLoading({
				title: info.furl
			 });
			 setTimeout(function () {
				uni.hideLoading();
			 }, 2000);
		}
		uni.downloadFile({
		  url: info.furl,
		  success: function (res) {
		    var filePath = res.tempFilePath;
		    uni.openDocument({
		      filePath: filePath,
		      showMenu: true,
		      success: function (res) {
			    uni.hideLoading()
		      }
		    });
		  }
		});
	}
}
//暴露方法
export default {
javaScriptFn
}