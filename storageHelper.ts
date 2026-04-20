import { sys } from "cc";

/**
 * 通用存储帮助类
 * 用于 Cocos Creator 项目的本地数据持久化
 * 
 * 使用示例：
 * ```typescript
 * // 设置数据
 * StorageHelper.setData("level", 10);
 * StorageHelper.setBooleanData("soundEnabled", true);
 * 
 * // 读取数据
 * const level = StorageHelper.getData<number>("level", 1);
 * const isSoundOn = StorageHelper.getBooleanData("soundEnabled", true);
 * ```
 */
class StorageHelper {
    /**
     * 初始化默认数据
     * 子类可继承并实现自己的默认值初始化
     */
    initData() {
        // 子类实现
    }

    /**
     * 获取布尔值
     * @param key 存储键
     * @param defData 默认值
     */
    getBooleanData(key: string, defData?: any): boolean {
        let data = this.getData(key, defData);
        if (!data) {
            return false;
        }
        return !!+data;
    }

    /**
     * 设置布尔值
     * @param key 存储键
     * @param defData 值
     */
    setBooleanData(key: string, defData: boolean) {
        let data = defData ? '1' : '0';
        this.setData(key, data);
    }

    /**
     * 获取数据
     * @param key 存储键
     * @param defData 默认值
     */
    getData<T>(key: string, defData?: T): any {
        if (!key) {
            console.error("StorageHelper 存储的key不能为空");
            return;
        }

        let data = sys.localStorage.getItem(key);
        if (!data) {
            return defData;
        }

        let pObject: T;
        try {
            pObject = JSON.parse(data);
        } catch (e) {
            console.error(`StorageHelper 解析失败, data=${data}`);
            pObject = null;
        }
        if (pObject) {
            return pObject
        }
        return data;
    }

    /**
     * 设置数据
     * @param key 存储键
     * @param data 数据
     */
    setData(key: string, data: any) {
        if (!key) {
            console.error("StorageHelper 存储的key不能为空");
            return;
        }
        if (!data && data != 0) {
            console.error("StorageHelper not data");
            return;
        }

        let dataStr: string = '';
        try {
            dataStr = JSON.stringify(data);
        } catch (e) {
            console.error(`StorageHelper 解析失败, data=${data}`);
            dataStr = null;
        }
        if (dataStr) {
            data = dataStr;
        }
        sys.localStorage.setItem(key, data);
    }
}

export let StorageHelper = new StorageHelper();
