# 教材版本与专题对照

在左侧课程目录选择教材版本，按对应年级和章节浏览。打开专题后，点击「查看本专题的教材版本对照」可以查看其他版本的关联章节和来源。选择会保存在当前浏览器；切换版本不会改变专题 ID 和已有学习记录。

## 目前覆盖

| 版本 | 已整理的范围 |
| --- | --- |
| 人教版 | 部分小学、初中数学及初中物理 |
| 北师大版 | 部分初中数学 |
| 苏教版 | 部分小学数学；与苏科版分开列出 |
| 苏科版、华师大版、浙教版 | 部分初中数学 |
| 沪科版 | 部分初中数学及八年级物理 |
| 教科版 | 部分八年级物理 |

对照的单位是**关联知识点**，不是整章等同。一个实验可能涉及多个章节，表中列的是主要关联章节。未找到可靠对应时显示「待核对」，仍可使用通用实验。目录来自不同年份与版本，不能据此判断某个地区正在使用哪版教材；以学校发放的教材为准。

例如，按所引用的目录，二次函数专题在人教版为九年级上册第26章，在北师大版为九年级下册第2章，在苏科版为九年级下册第6章，在沪科版为九年级上册第21章。杠杆专题的人教版目录列在八年级下册第十二章，教科版目录列在八年级下册第十一章。专题内容共用，目录位置随版本变化。

## 来源与授权

- 数学目录的主要参考为 [LibreMath 的教材章节总账](https://github.com/itopidea/libremath/blob/main/src/data/textbook-map.yaml)，由 [LibreMath](https://github.com/itopidea/libremath) 整理，内容按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 提供。本项目选取部分章节元数据，将知识点关联到本项目专题，并调整展示格式；未引入该项目的教学正文或代码。
- 人教版物理参考人教社公开的 [八上](https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250823.shtml)、[八下](https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250712.shtml)、[九年级全一册](https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250822.shtml) 旧版目录。
- 沪科版和教科版物理参考 [沪科版八年级公开目录](https://www.yeyulingfeng.com/wendang/91244860.html)、[教科版八下公开目录](https://www.haoduoyun.cc/book/jkb/wuli/8x.shtml)。苏教版小学参考 [一上](https://www.haoduoyun.cc/book/sjb/shuxue/yinianji_1s/3.shtml)、[一下](https://www.haoduoyun.cc/book/sjb/shuxue/yinianji_1x.shtml)、[三上](https://www.haoduoyun.cc/book/sjb/shuxue/sannianji_3s/2.shtml)、[五上](https://www.haoduoyun.cc/book/sjb/shuxue/wunianji_5s/2.shtml)、[五下](https://www.haoduoyun.cc/book/sjb/shuxue/wunianji_5x/82.shtml)。这些是第三方目录，后续应优先用对应版次的出版社目录或纸质教材复核。

## 同类项目带来的改进

| 参考项目 | 可借鉴之处 | 本项目的做法 |
| --- | --- | --- |
| [LibreMath](https://github.com/itopidea/libremath) | 将教材册次、章节与知识点分开记录 | 增加版本目录映射，保留专题 ID；每条映射可查看来源，未确认项不猜测 |
| [PhET 力与运动模拟](https://github.com/phetsims/forces-and-motion-basics) | 用可调参数的互动实验帮助观察现象 | 增加实验观察记录，可记录两次参数并查看变化，提示一次只改变一个变量 |
| [GeoGebra 集成项目](https://github.com/geogebra/integration) | 在网页中使用动态数学图形 | 继续使用现有本地交互画布，按需加载专题，避免增加外部运行服务 |

这些是设计层面的比较，不代表功能完全相同，也未复制其代码。版本映射按需加载；只有用户展开对照才请求其余目录，不引入新的运行依赖或在线接口。

## 维护映射

在 `src/modules/editions/data/` 下对应版本文件中，以专题 ID 为键填写 `[年级数字, 上/下/全, 章节名称, 关联知识点, 来源 ID]`。来源在 `src/modules/editions/index.ts` 登记。新增映射时核对具体版次和知识点，不能确认就暂不填写。不同版本共用 `src/modules/registry.ts` 中的专题及学习进度。
