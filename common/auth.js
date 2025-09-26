/*
1.访问权限
判断是否有权限访问
没有权限访问显示设备码复制页面
2.登录用户权限
判断用户是否已登录，登录用户直接登录获取token进入首页
*/

//1.访问权限
/*未授权弹出*/
var thats = ""
function openAuthor(){
	uni.showModal({
		title:"系统提示",
		content:"需要获取您的设备信息~请授权后退出App重新进入",
		showCancel:false,
		confirmText:'确认',
		success: function (res) {
			if (res.confirm) {
				uni.openAppAuthorizeSetting({
					success(res) {
					  console.log(res)
				   }
				})
			}
		}
	})
}


function requestAndroidPermission(t) {
	thats = t
	plus.android.requestPermissions(
		["android.permission.READ_PHONE_STATE","android.permission.ACCESS_NETWORK_STATE","android.permission.ACCESS_WIFI_STATE"],
		function(resultObj) {
			var result = 0;
			for (var i = 0; i < resultObj.granted.length; i++) {
				var grantedPermission = resultObj.granted[i];
				result = true;
			}
			for (var i = 0; i < resultObj.deniedPresent.length; i++) {
				var deniedPresentPermission = resultObj.deniedPresent[i];
				console.log('拒绝本次申请的权限：' + deniedPresentPermission);
				result = false
			}
			for (var i = 0; i < resultObj.deniedAlways.length; i++) {
				
				var deniedAlwaysPermission = resultObj.deniedAlways[i];
				console.log('永久拒绝申请的权限：' + deniedAlwaysPermission);
				result =false
			}
			if(result){
				setTimeout(function(){
					plus.navigator.closeSplashscreen();
					getdeviceId()
				},100)
			}else{
				uni.hideLoading();
				openAuthor()
				
			}
		},
		function(error) {
			console.log('申请权限错误：' + error.code + " = " + error.message);
		}
	);
}
function getdeviceId(){
	console.log("正在获取设备号...")
	plus.device.getInfo({
		success: function(e) {
			console.log(e)
			if(e.uuid !="" && e.uuid.length >= 16 && e.uuid.length <= 20 ){
				thats.uuid = e.uuid
				alertTS(e.uuid);
			}else{
				uni.hideLoading();
				uni.showModal({
					title:"错误提示",
					content:"获取设备码失败，请退出重试！",
					showCancel:false,
					confirmText:'退出',
					success: function (res) {
						if (res.confirm) {
							plus.runtime.quit();
						}
					}
				})
			}
		},
		fail: function(e) {
			uni.hideLoading();
			uni.showModal({
				title:"错误提示",
				content:"获取设备码失败，请退出重试！",
				showCancel:false,
				confirmText:'退出',
				success: function (res) {
					if (res.confirm) {
						plus.runtime.quit();
					}
				}
			})
		}
	});
}

function alertTS(id){
	uni.request({
		url:'http://119.23.56.215/FRQSERVE/ZHZSLoginCheck?area='+thats.ftitle+'&deviceId='+id,
		dataType:'json',
		method:'GET',
		sslVerify: false,
		success: (res) => {
			uni.hideLoading()
			if(res.data.checkResult == "success"){
				uni.setStorage({
					key: thats.fxmmc+'_deviceId',
					data: id,
					success: function () {
						uni.reLaunch({
							url: '../login/login'
						});
					}
				});
			}else{
				uni.showToast({
					title: "暂无访问权限",
					icon:'none',
					duration: 2000
				});
			}
			
		},
		fail: (res) => {
			uni.hideLoading()
		}
	})
}

  // 暴露出这些属性
  export default {
   requestAndroidPermission
  }