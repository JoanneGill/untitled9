//方式1进入直播间
function xiaohonshu(nickName,videoName,dieTime){
    let node1 = null;
    nickName = nickName+''
    videoName = videoName+''
    if (myCome || textMatch(".*" + changeSpecialChar(nickName) + " 来了").getOneNodeInfo(15000)) {
        //先截图
        screenshot()
        comeBreakTimes =0;
        check10Time(videoName,dieTime)
    }
    //找不到 来了 控件 说明没有进入指定直播间
    else {
        //直播间链接过期或者直播间找不到我来了
        console.log("找不到直播间,重新尝试")
        //上下滑动操作确认进入指定直播间
        if (checkCome(nickName,videoName)){
            screenshot();
            comeBreakTimes =0;
            check10Time(videoName,dieTime)
            //结束退出
        }
        else {
            // xigua2(nickName,videoName,dieTime)
            //回到主页
            closeAppXiFaTo(projectAppInfo.xiaohonshu.pkgName,null)
            //增加错误次数
            comeBreakTimes++;
            if (comeBreakTimes%5 === 0) {
                utils.openApp(PKGName)
                let m =  {
                    "show":true,
                    "x": 0,
                    "y": device.getScreenHeight()*10/40,
                    "w": device.getScreenWidth()/2,
                    "h": device.getScreenHeight()/2,
                    "textSize": 14,
                }
                setLogViewSizeEx(m);
                loge("账号不活跃停止运行账号不活跃停止运行账号不活跃停止运行");
                console.log("找不到对应直播间，或其他未知错误,下面执行关闭app操作");
                ui.showLogWindow();
                exit();
            }
        }
    }
}