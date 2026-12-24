# 符德勇的博客

基于 **Hexo 8.1.2** 与 **Matery 2.0.1** 主题搭建的个人博客，部署在 GitHub Pages。

- 线上地址：https://dzwxszwm.github.io/
- GitHub 仓库：https://github.com/dzwxszwm/dzwxszwm.github.io

## 博客文章

1. 《奇迹·笨小孩》观后感：平凡人的微光，也能照亮“奇迹”
2. 大学生创业励志片观后感：《中国合伙人》——把理想写进现实，把青春活成答案
3. 6.4万条上海餐饮数据画像：人均消费中位数45元，以及五分之一样本相同的“神秘分数”（由 `上海餐饮_清洗后(1).xlsx` 单独整理成篇）

## 目录说明

- `_config.yml`：站点标题、作者、语言、URL、主题和 `hexo-deployer-git` 部署配置
- `themes/matery/`：Matery 主题文件与菜单配置
- `source/_posts/`：Markdown 博客文章
- `source/about/`、`source/tags/`、`source/categories/`：关于、标签与分类页面
- `source/data/sh_food_summary.json`：餐饮博客图表读取的汇总数据
- `source/js/sh-food-charts.js`：餐饮数据专篇 ECharts 图表与筛选逻辑
- `public/`：执行 `hexo generate` 后生成的静态部署文件

## 常用命令

```bash
# 安装依赖
npm install

# 清理并本地预览（默认 http://localhost:4000）
npx hexo clean
npx hexo generate
npx hexo server

# 一键发布到 GitHub Pages（gh-pages 分支）
npx hexo clean && npx hexo generate && npx hexo deploy
```
