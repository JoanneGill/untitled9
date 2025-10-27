function check10Time(videoName, dieTime,type) {
    let node1 = null;
    videoName = videoName + ''
    let onLineTime = new Date().getMinutes();
    let state =0;
    // 按照设定时长
//     1696199317079
    setFixedViewText("版本号："+ui.getConfig("version")+"\n"+"昵称:" + ui.getConfig("personName") + "  机器编码:" + ui.getConfig("deviceNickName")
        + " 直播名称:" + ui.getConfig("videoName") + " 时长:" + (new Date().getMinutes() - onLineTime) + "分钟")

    while (true) {
        //检查弹出窗

        node1 =  textMatch("升级版本").getOneNodeInfo(1000)
        if (node1) {desc("关闭").drawingOrder(1).getOneNodeInfo(2000).click()}

        if ( waitExistNode(text(videoName), 5000) ) {
            Working = true;
            checkTimes = 0;

            //可以在这反馈给服务端一些东西
            logi("任务倒计时" + "" + Math.trunc(ui.getConfig("time") / 60000 - new Date().getTime() / 60000) + "分钟");
            if (stopWork) {
                loge("连接服务器错误");
            }
            if ((type == 2 && dieTime -150*1000 < new Date().getTime() && state == 0) ){
                chancelConcern(videoName)
                state = 1;
            }
        }
        // 不在直播间了
        else {
            clickPoint(580 + random(-10, 10), 180 + random(-10, 10))
            sleep(1000);
            if (waitExistNode(text(videoName), 10000)) {
                Working = true;
                checkTimes = 0;
                setFixedViewText("版本号："+ui.getConfig("version")+"\n"+"抖音昵称:" + ui.getConfig("personName") + "  机器编码:" + ui.getConfig("deviceNickName")
                    + " 直播名称:" + ui.getConfig("videoName") + " 时长:" + (new Date().getMinutes() - onLineTime) + "分钟")
                //可以在这反馈给服务端一些东西
              logi("任务倒计时" + "" + Math.trunc(ui.getConfig("time") / 60000 - new Date().getTime() / 60000) + "分钟");
                if (stopWork) {
                    loge("连接服务器错误");
                }
                continue;
            }
            checkTimes = checkTimes+1;
            if (checkTimes%4 === 0 ) {
                console.log("不在直播间了")
                return false;
            }
        }
    }
}

//检查来到直播间

function checkCome(personName,videoName){

    personName = personName + ''

    videoName = videoName+''

    personName = changeSpecialChar(personName)

    let j = 1

    for (; j <= 1; j++) {
        if (centerswipUp()) {
            //弹窗检测
            sleep(2000);
            thread.execAsync(function() {
                let t = textMatch("放弃优惠").getOneNodeInfo(1000)
                if (t) {
                    t.click();
                }

               t = textMatch("开心收下").getOneNodeInfo(1000)
                if (t) {
                    clickPoint(device.getScreenWidth() / 2, device.getScreenHeight() / 2)
                }

                t = textMatch("暂不开启|暂不使用").getOneNodeInfo(1000)
                if (t) {
                    t.click();
                }

                t = textMatch("升级版本").getOneNodeInfo(1000)
                if (t) {
                    desc("关闭").drawingOrder(1).getOneNodeInfo(2000).click()
                }
            })

        }
        else {
            centerswipUp()
        }
        sleep(random(3000,4000));
    }
    for (; j >= 0; j--) {
        centerswipDown();
        if(textMatch(".*" + personName + " 来了").getOneNodeInfo(15000) && text(videoName).getOneNodeInfo(15000)) {
            return true;
        }
        sleep(3000);
    }
    return false;
}
//取消关注函数
function  chancelConcern(videoName){
    videoName = videoName+''
    //点击头像
    // let node5= id("com.ss.android.article.video:id/bc").drawingOrder(1).depth(17).index(1).getOneNodeInfo(2000)
    ui.closeLogWindow();
    let node5 =  text(videoName).getOneNodeInfo(10000);
    if (node5) {
        node5.click();
        sleep(4000);
        let node6 = text("取消关注").getOneNodeInfo(3000)
        if (node6) {
            node6.click();
            sleep(4000)
            let node7 = text("确定").getOneNodeInfo(3000)
            sleep(4000);
            if (node7) {
                node7.click();
                sleep(1000);
                back();
            } else {
                loge("取消关注失败");
                return false
            }
        } else {   loge("取消关注失败");
            return false
        }
    } else {
        loge("取消关注失败");
        return false

    }
  ui.showLogWindow();
}


