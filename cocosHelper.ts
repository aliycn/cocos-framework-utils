import { _decorator, Component, Node, isValid, Sprite, SpriteFrame, Label, EditBox, RichText, UITransform, Vec2, Vec3, Camera, tween } from 'cc';

/**
 * Cocos Creator 通用工具类
 * 包含常用的节点操作、资源加载、UI更新等方法
 * 
 * 使用示例：
 * ```typescript
 * // 更新文本
 * CocosHelper.updateLabelText(node, "Hello World");
 * 
 * // 加载图片
 * await CocosHelper.updateSpriteSync(node, "path/to/image");
 * 
 * // 异步加载头像
 * await CocosHelper.loadAvatarImageAsync(node, "http://example.com/avatar.png");
 * ```
 */
class Helper {
    /**
     * 添加按钮点击事件
     * @param n 节点
     * @param event 事件类型
     * @param callback 回调函数
     * @param target 目标对象
     * @param waitTimeSec 冷却时间（秒）
     * @param args 参数
     */
    addButtonLister(n: Node, event: string, callback: Function, target: any, waitTimeSec = 0, ...args) {
        n.off(event);
        n.on(event, () => {
            if (waitTimeSec) {
                let clickTime = n['clickTime'] || new Date().getTime();
                let nowTime = new Date().getTime();
                let offsetTime = (nowTime - clickTime) / 1000;
                if (offsetTime && offsetTime < waitTimeSec) return;
                n['clickTime'] = nowTime;
            }
            callback.call(target, n, ...args);
        })
    }

    /**
     * 动态添加事件处理器
     * @param n 节点
     * @param className 类名
     * @param callFuncName 函数名
     * @param customData 自定义数据
     */
    addEventHandler(n: Node, className: string, callFuncName: string, customData = '') {
        let handler = new Component.EventHandler();
        handler.target = n;
        handler.component = className;
        handler.handler = callFuncName;
        handler.customEventData = customData;
        return handler;
    }

    /**
     * 同步更新图片
     * @param node 节点
     * @param url 资源路径
     */
    async updateSpriteSync(node: Node, url: string) {
        if (!isValid(node)) {
            console.error(`updateSpriteSync not node = ${url}`);
            return;
        }

        let sprite: Sprite = node.getComponent(Sprite);
        if (!sprite) {
            console.error(`updateSpriteSync not sprite = ${url}`);
            return;
        }

        // 加载资源逻辑需根据项目实现
        console.warn('请实现资源加载方法');
    }

    /**
     * 异步更新图片
     * @param node 节点
     * @param url 资源路径
     * @param isRemote 是否远程资源
     */
    updateSpriteAsync(node: Node, url: string, isRemote: boolean = false) {
        if (!isValid(node)) {
            console.error(`updateSpriteAsync not node = ${url}`);
            return;
        }
        let sprite: Sprite = node.getComponent(Sprite);
        if (!sprite) {
            console.error(`updateSpriteAsync not sprite = ${url}`);
            return;
        }
        
        // 加载资源逻辑需根据项目实现
        console.warn('请实现资源加载方法');
    }

    /**
     * 异步更新头像图片
     * @param node 节点
     * @param logo 头像URL或ID
     */
    async loadAvatarImageAsync(node: Node, logo: string | number) {
        if (!isValid(node)) {
            console.error(`loadAvatarImageAsync not node = ${logo}`);
            return;
        }
        let sprite: Sprite = node.getComponent(Sprite);
        if (!sprite) {
            console.error(`loadAvatarImageAsync not sprite = ${logo}`);
            return;
        }

        // 判断是否为网络头像 URL
        if (typeof logo === 'string' && (logo.startsWith('http://') || logo.startsWith('https://'))) {
            // 网络头像：直接使用 URL
            this.updateSpriteAsync(node, logo, true);
            return;
        }

        // 本地预设头像
        let defaultLogo = '1';
        if (!logo) logo = defaultLogo;
        let url = `head/head${logo}`;
        
        // 加载资源逻辑需根据项目实现
        console.warn('请实现资源加载方法');
    }

    /**
     * 更新 Label 文本
     * @param node 节点或 Label 组件
     * @param strKey 文本内容
     * @param isI18n 是否使用国际化
     */
    updateLabelText(node: Node | Label, strKey: string | number, isI18n = false) {
        if (!isValid(node)) {
            console.error(`LabelText not node = ${strKey}`);
            return;
        }
        let label: Label = node instanceof Node ? node.getComponent(Label) : node
        if (!label) {
            console.error(`LabelText not label = ${strKey}`);
            return;
        }
        strKey = strKey + "";
        label.string = strKey;
    }

    /**
     * 更新 EditBox 文本
     * @param node 节点或 EditBox 组件
     * @param strKey 文本内容
     */
    updateEditBoxText(node: Node | EditBox, strKey: string) {
        if (!isValid(node)) {
            console.error(`EditBoxText not node = ${strKey}`);
            return;
        }
        let editbox: EditBox = node instanceof Node ? node.getComponent(EditBox) : node
        if (!editbox) {
            console.error(`EditBoxText not editbox = ${strKey}`);
            return;
        }
        editbox.string = strKey;
    }

    /**
     * 更新 RichText 文本
     * @param node 节点或 RichText 组件
     * @param strKey 文本内容
     */
    updateRichText(node: Node | RichText, strKey: string) {
        if (!isValid(node)) {
            console.error(`RichText not node = ${strKey}`);
            return;
        }
        let richText: RichText = node instanceof Node ? node.getComponent(RichText) : node
        if (!richText) {
            console.error(`RichText not richText = ${strKey}`);
            return;
        }
        richText.string = strKey;
    }

    /**
     * 坐标转换
     * @param curNode 当前节点
     * @param targetNode 目标节点
     */
    convertToNodeSpaceAR(curNode: Node, targetNode: Node) {
        return targetNode.getComponent(UITransform).convertToNodeSpaceAR(curNode.parent.getComponent(UITransform).convertToWorldSpaceAR(curNode.getPosition()));
    }

    /**
     * 通过当前坐标转化为目标节点坐标
     * @param nodePos 节点当前坐标
     * @param nodeParent 节点父节点
     * @param targetNode 目标节点
     */
    convertToPosSpaceAR(nodePos: Vec2, nodeParent: Node, targetNode: Node) {
        return targetNode.getComponent(UITransform).convertToNodeSpaceAR(nodeParent.getComponent(UITransform).convertToWorldSpaceAR(new Vec3(nodePos.x, nodePos.y, 0)));
    }

    /**
     * 世界坐标转屏幕坐标
     * @param camera 相机
     * @param wordPos 世界坐标
     */
    wordToScree(camera: Camera, wordPos: Vec3) {
        return camera.worldToScreen(wordPos);
    }
}

export let CocosHelper = new Helper();
