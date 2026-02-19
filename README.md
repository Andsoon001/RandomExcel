# Excel 练习数据生成器

纯前端工具，用于随机生成高仿真中文业务数据，并导出为 `.xlsx` / `.csv`，适合电子表格练习、函数训练和数据清洗演练。

## 功能

- 20 种表格模板，覆盖：人力、财务、销售、行政/运营
- 自定义每文件行数（1-5000）与每模板文件数（1-20）
- 支持导出单个/批量文件，或 ZIP 打包下载
- 页面内预览（默认显示前 100 行）

## 技术栈

- 原生 HTML/CSS/JavaScript
- [SheetJS](https://github.com/SheetJS/sheetjs) 生成 Excel/CSV
- [JSZip](https://github.com/Stuk/jszip) 打包 ZIP
- [FileSaver.js](https://github.com/eligrey/FileSaver.js) 浏览器下载

## 使用方式

直接用浏览器打开 `excel-generator.html`。

> 需要联网加载 CDN 依赖。

## 本次优化（2026-02-13）

- 生成流程改为异步分帧，降低大批量生成时 UI 卡顿
- 增加生成结果缓存键，相同配置重复预览不再重新生成
- 模板与分类索引改为 Map，减少频繁查找开销
- 类目选择改为事件委托，减少监听器数量
- 预览表格改为 DOM 节点渲染，减少字符串拼接开销
- 导出流程复用配置，减少重复读取和模板查找
- 修复页面文案乱码，脚本改为 `defer` 加载
