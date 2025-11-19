// 商品类
class Product {
    constructor(name, price, stock) {
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    // 添加库存
    addStock(quantity) {
        if (quantity > 0) {
            this.stock += quantity;
            return true;
        }
        return false;
    }

    // 减少库存
    reduceStock(quantity) {
        if (quantity > 0 && this.stock >= quantity) {
            this.stock -= quantity;
            return true;
        }
        return false;
    }

    // 获取商品信息
    getInfo() {
        return {
            name: this.name,
            price: this.price,
            stock: this.stock
        };
    }
}

// 售货机类
class SellingMachine {
    constructor() {
        this.products = new Map(); // 使用Map存储商品，key为商品名称
    }

    // 添加商品到售货机
    addProduct(name, price, stock) {
        if (!this.products.has(name)) {
            this.products.set(name, new Product(name, price, stock));
            console.log(`商品 "${name}" 已添加到售货机`);
            return true;
        } else {
            console.log(`商品 "${name}" 已存在`);
            return false;
        }
    }

    // 列出所有商品
    listProducts() {
        console.log("=== 售货机商品列表 ===");
        if (this.products.size === 0) {
            console.log("售货机暂无商品");
            return;
        }

        let index = 1;
        for (let product of this.products.values()) {
            const info = product.getInfo();
            console.log(`${index}. 商品名称: ${info.name}, 库存: ${info.stock}, 价格: ¥${info.price.toFixed(2)}`);
            index++;
        }
        console.log("==================");
    }

    // 补货
    restock(name, quantity) {
        if (!this.products.has(name)) {
            console.log(`错误: 商品 "${name}" 不存在`);
            return false;
        }

        const product = this.products.get(name);
        if (product.addStock(quantity)) {
            console.log(`商品 "${name}" 补货成功，添加了 ${quantity} 件，当前库存: ${product.stock}`);
            return true;
        } else {
            console.log("错误: 补货数量必须大于0");
            return false;
        }
    }

    // 销售商品
    sellProduct(name, quantity, money) {
        // 检查商品是否存在
        if (!this.products.has(name)) {
            console.log(`错误: 商品 "${name}" 不存在`);
            return { success: false, message: "商品不存在" };
        }

        const product = this.products.get(name);
        const info = product.getInfo();

        // 检查库存是否充足
        if (info.stock < quantity) {
            console.log(`错误: 商品 "${name}" 库存不足，当前库存: ${info.stock}，需要: ${quantity}`);
            return { success: false, message: "库存不足" };
        }

        // 计算总价
        const totalPrice = info.price * quantity;

        // 检查金额是否足够
        if (money < totalPrice) {
            console.log(`错误: 金额不足，需要: ¥${totalPrice.toFixed(2)}，支付: ¥${money.toFixed(2)}，还差: ¥${(totalPrice - money).toFixed(2)}`);
            return { success: false, message: "金额不足", need: totalPrice - money };
        }

        // 扣除库存
        if (product.reduceStock(quantity)) {
            const change = money - totalPrice;
            console.log(`购买成功！商品: ${name}，数量: ${quantity}，总价: ¥${totalPrice.toFixed(2)}，支付: ¥${money.toFixed(2)}，找零: ¥${change.toFixed(2)}`);
            return { 
                success: true, 
                message: "购买成功", 
                change: change,
                product: name,
                quantity: quantity,
                totalPrice: totalPrice
            };
        } else {
            console.log("错误: 销售失败");
            return { success: false, message: "销售失败" };
        }
    }

    // 获取商品详细信息
    getProductInfo(name) {
        if (this.products.has(name)) {
            return this.products.get(name).getInfo();
        }
        return null;
    }
}

// 示例使用
function demonstrateVendingMachine() {
    console.log("=== 自动售货系统演示 ===\n");

    // 创建售货机实例
    const machine = new SellingMachine();

    // 添加商品
    console.log("1. 添加商品到售货机:");
    machine.addProduct("可乐", 3.5, 10);
    machine.addProduct("矿泉水", 2.0, 15);
    machine.addProduct("薯片", 5.0, 8);
    machine.addProduct("巧克力", 4.5, 12);
    console.log("");

    // 列出所有商品
    console.log("2. 查看商品列表:");
    machine.listProducts();
    console.log("");

    // 补货示例
    console.log("3. 补货示例:");
    machine.restock("可乐", 5);
    machine.restock("矿泉水", 10);
    console.log("");

    // 再次查看商品列表
    console.log("4. 补货后的商品列表:");
    machine.listProducts();
    console.log("");

    // 销售示例
    console.log("5. 销售示例:");
    
    // 成功购买
    console.log("a) 成功购买:");
    machine.sellProduct("可乐", 2, 10.0);
    
    // 金额不足
    console.log("\nb) 金额不足:");
    machine.sellProduct("薯片", 2, 5.0);
    
    // 库存不足
    console.log("\nc) 库存不足:");
    machine.sellProduct("矿泉水", 30, 100.0);
    
    // 商品不存在
    console.log("\nd) 商品不存在:");
    machine.sellProduct("咖啡", 1, 10.0);
    console.log("");

    // 最终商品列表
    console.log("6. 最终商品列表:");
    machine.listProducts();
}

// 如果直接运行此文件，则执行演示
if (require.main === module) {
    demonstrateVendingMachine();
}

// 导出类供其他模块使用
module.exports = { Product, SellingMachine };