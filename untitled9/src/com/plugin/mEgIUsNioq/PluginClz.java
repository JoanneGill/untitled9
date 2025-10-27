package com.plugin.mEgIUsNioq;

import android.app.Activity;
import android.content.Context;

import android.os.Build;
import android.os.Handler;
import android.os.Looper;

/**
 * 最小化：只提供退出自身应用的方法。
 * 构造时接收宿主传入的 Context（建议传入 Activity 实例以保证优雅退出）。
 */
public class PluginClz {

        private static final String TAG = "PluginClz";
        private final Handler mainHandler = new Handler(Looper.getMainLooper());



    /**
     * 请求退出：不会直接 killProcess/System.exit。
     * 如果 context 是 Activity，会在主线程短延时后调用 finish()（或 finishAffinity）。
     */
    /**
     * 请求退出：不强制 kill 进程，仅在主线程延迟安全调用 finish 系列方法。
     * 使用匿名 Runnable（避免 Java 8 lambda/desugar 问题）。
     */
    public void exitApp( Context context) {
        if (!(context instanceof Activity)) {
            return;
        }

        final Activity act = (Activity) context;

        // 延迟执行，避免在 JS/宿主当前调用链仍在运行时立即销毁导致崩溃
        mainHandler.postDelayed(new Runnable() {
            @Override
            public void run() {
                try {
                    // 再次检查 Activity 状态（API 17+ 提供 isDestroyed）
                    if (act.isFinishing()) {

                        return;
                    }
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN_MR1) {
                        if (act.isDestroyed()) {
                            return;
                        }
                    }

                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                        act.finishAndRemoveTask();
                    } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN) {
                        act.finishAffinity();
                    } else {
                        act.finish();
                    }
                } catch (Throwable t) {
                    // 捕获所有异常，避免抛回宿主导致崩溃
                }
            }
        }, 150); // 150ms 延迟，你可以根据实际调整为 100-300ms
    }


    }
