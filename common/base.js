/*
app基本信息
fxmmc  项目名称，一般由项目所在市县首字母组成
ftitle app标题
api   项目地址
versionMc 查询版本号等接口的名称，用于自动更新
deviceId  设备号，需要单独的设备号，请设置为空
*/
const appBaseInfo = {
	fxmmc:'YLXAPP',
	ftitle:'炎陵县财税综合信息平台',
	api:'https://218.75.217.233:8094/APP/page/',
	versionMc:'YLX20220301ZS',
	deviceId:'YLX20220301ZS'
};
/*
用户登录信息
userId   用户的id
token    用户的登录id
*/
const appUserInfo = {
	userId:'',
	token:''
};

const fxmmc = appBaseInfo.fxmmc
const ftitle = appBaseInfo.ftitle
const api = appBaseInfo.api
const versionMc = appBaseInfo.versionMc;

//设备号
var deviceId = appBaseInfo.deviceId;
uni.getStorage({
	key: fxmmc+'_deviceId',
	success: function (res) {
		deviceId = res.data
	}
});
//用户id
var userId = appUserInfo.userId;
//登录标识
var token = appUserInfo.token;
/*
获取用户登录信息
*/
function getUserInfo(call){
uni.getStorage({
	key: fxmmc+'_token',
	success: function (res) {
		token = res.data
		uni.getStorage({
			key: fxmmc+'_userId',
			success: function (res) {
				userId = res.data
				call&&call(token,userId)
			}
		});
	}
});
}
getUserInfo()
/*
删除登录信息
退回登录页
*/
var removeLogin = function (){
	 uni.removeStorage({
		key: fxmmc+'_token',
		success: function (res) {
		}
	 });
	 uni.removeStorage({
		key: fxmmc+'_userId',
		success: function (res) {
		}
	});
	uni.reLaunch({
		url: '../login/login'
	});
}
/*
封装请求
第一步获取用户登录信息
第二步添加用户信息，发送后台请求
第三步 判断是否登录；是：返回前端；否：清除登录信息，返回登录页面
*/
var getdata = function(url,call,data){
	getUserInfo(function(token,userId){
		uni.showLoading({
			title: '请求中..'
		});
		uni.request({
			url:api+url,
			data:data || {},
			header:{
				token:token,
				uid:userId
			},
			dataType:'json',
			method:'GET',
			sslVerify: false,
			success: (res) => {
				uni.hideLoading() 
				if(res.data.code != -1){
					call(res.data)
				}else{
					uni.showToast({
						title: '登录失效',
						icon:'none',
						duration: 2000
					});
					removeLogin()
				}
			},
			fail: (res) => {
				uni.hideLoading() 
				uni.showToast({
					title: res,
					icon:'none',
					duration: 2000
				});
			}
		})
		
	})
}
/*
判断是否登录
uderId
不为空：请求后台判断，登录返回true
为空：直接登录页
*/
var islogin = function(call){
	uni.hideLoading() 
	if(userId){
		getdata("isLogin",function(){
			call(true)
		})
	}else{
		uni.reLaunch({			url: '../login/login'		});
	}
}	
  // 暴露出这些属性
  export default {
	appBaseInfo,
	appUserInfo,
	removeLogin,
	getdata,
	islogin,
	fxmmc,
	getUserInfo,
	versionMc
  }