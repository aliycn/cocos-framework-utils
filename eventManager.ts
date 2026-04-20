import { Component, Node } from "cc";

interface Listener {
    handler: (...args: any) => void,
    target: Object
}

/**
 * 通用事件管理器
 * 用于 Cocos Creator 项目的消息发布/订阅
 * 支持自动清理已销毁组件的监听器
 * 
 * 使用示例：
 * ```typescript
 * // 注册事件
 * EventManager.getInstance().on("GameStart", this.onGameStart, this);
 * 
 * // 触发事件
 * EventManager.getInstance().emit("GameStart", { level: 1 });
 * 
 * // 移除事件
 * EventManager.getInstance().off("GameStart", this);
 * ```
 */
export class EventManager {
    private static _instance: EventManager = null;
    private _eventListeners: Map<string, Listener[]> = new Map<string, Listener[]>();

    /**
     * 获取单例实例
     */
    public static getInstance(): EventManager {
        if (!this._instance) {
            this._instance = new EventManager();
        }
        return this._instance;
    }

    /**
     * 注册事件监听
     * @param eventName 事件名
     * @param handler 回调函数
     * @param target 监听目标（Component 或 Node 会自动清理）
     * @returns 当前事件的监听器数量
     */
    public on(eventName: string, handler: (...args: any) => void, target: Object): number {
        if (this._isNull(target)) return 0;

        const it: Listener = { handler: handler, target: target };
        let listener: Listener[] = this._eventListeners.get(eventName) || [];
        if (listener.length < 1) {
            this._eventListeners.set(eventName, [it]);
            return 1;
        }

        this._eventListeners.set(eventName, listener.filter((it: Listener) => {
            if (it.target instanceof Component) {
                return !this._isNull(it.target.node.parent);
            } else if (it.target instanceof Node) {
                return !this._isNull(it.target["parent"]);
            } else {
                return it.target;
            }
        }));

        this._eventListeners.get(eventName).push(it);
        return this._eventListeners.get(eventName).length;
    }

    /**
     * 触发事件
     * @param eventName 事件名
     * @param args 参数
     */
    public emit(eventName: string, ...args: any) {
        const listener: Listener[] = this._eventListeners.get(eventName) || [];
        if (listener.length < 1) return;

        this._eventListeners.set(eventName, listener.filter((it: Listener) => {
            if (it.target instanceof Component) {
                return !this._isNull(it.target.node.parent);
            } else if (it.target instanceof Node) {
                return !this._isNull(it.target["parent"]);
            } else {
                return it.target;
            }
        }));

        this._eventListeners.get(eventName).forEach((it: Listener) => {
            it.handler.apply(it.target, args);
        });
    }

    /**
     * 移除指定目标的事件监听
     * @param eventName 事件名
     * @param target 监听目标
     */
    public off(eventName: string, target: Object) {
        const list: Listener[] = this._eventListeners.get(eventName) || [];
        this._eventListeners.set(eventName, list.filter((it: Listener) => {
            return it.target !== target;
        }))
    }

    /**
     * 移除指定目标的所有事件监听
     * @param target 监听目标
     */
    public offAll(target: Object) {
        if (this._isNull(target)) return;
        for (let [key, list] of this._eventListeners) {
            this._eventListeners.set(key, list.filter((it: Listener) => { return it.target !== target; }))
        }
    }

    private _isNull(obj: Object): boolean { return obj === undefined || obj === null; }
}
