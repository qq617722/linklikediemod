/*
 * ============================================================
 *  个人主页内容配置（先改这里，再刷新浏览器即可）
 * ============================================================
 *  - 所有文案、链接、项目卡片都是占位内容，可以自由替换。
 *  - 结构名（id、icon、section、action）请不要随手改。
 *  - 图标名可用：layers / note / image / wrench / user / link /
 *    bell / grid4 / sliders / speaker / arrow-right / folder / edit /
 *    star / gift / cart / clock / book / heart
 *  - href 留空 "" 的卡片点击后会显示“占位内容”。
 *  - 外部链接会打开新标签页；本地链接直接打开对应服务。
 */
window.SITE_CONTENT = {
  "meta": {
    "title": "linklikediemod",
    "description": "蝶家军喜欢喜欢俱乐部",
    "lang": "zh-CN"
  },
  "site": {
    "name": "Diemod",
    "latin": "YOUR NAME",
    "handle": "@yourname",
    "bio": "hello megu",
    "intro": "这里会放你的作品、日志，以及一些正在折腾的小东西。",
    "status": "正在搭建",
    "homeBadge": "HOME",
    "homeNumber": "S",
    "counter": "∞"
  },
  "defaults": {
    "wallpaper": "sample",
    "showClock": true,
    "showGreeting": true,
    "wallpaperCrops": {}
  },
  "wallpapers": [
    {
      "id": "sample",
      "name": "103期",
      "gradient": "linear-gradient(150deg,#e9def8 0%,#cadcf5 52%,#f4e0ef 100%)",
      "tone": "#e9d5bd"
    },
    {
      "id": "warm",
      "name": "104期",
      "gradient": "linear-gradient(150deg,#f2e5f5 0%,#d6e4f3 52%,#f5e9dc 100%)",
      "tone": "#e8cfb0"
    },
    {
      "id": "sky",
      "name": "105期",
      "gradient": "linear-gradient(150deg,#e1edfa 0%,#dce6fa 52%,#eee0f4 100%)",
      "tone": "#cbe7f3"
    },
    {
      "id": "graduation",
      "name": "103毕业",
      "gradient": "linear-gradient(150deg,#f7e8dd 0%,#e9d9ee 52%,#d3e4f4 100%)",
      "tone": "#e3d4e5"
    }
  ],
  "hero": {
    "primary": {
      "kicker": "ORIGINAL CHARACTERS",
      "title": "OC 展示",
      "hint": "人物设定与多图画廊",
      "section": "oc"
    },
    "secondary": {
      "kicker": "STORY ARCHIVE",
      "title": "小说存档",
      "hint": "我写的故事与章节",
      "section": "novels"
    }
  },
  "promos": [
    {
      "layout": "commission",
      "eyebrow": "COMMISSIONS",
      "title": "约稿展示",
      "text": "收到的稿件与画师信息，按自定义标签整理。",
      "badge": "COMMISSION",
      "theme": "sunset",
      "section": "commissions"
    },
    {
      "layout": "gacha",
      "eyebrow": "GACHA",
      "title": "Stage",
      "text": "抽卡模块暂时只是占位，内容之后补充。",
      "badge": "GACHA",
      "theme": "aqua",
      "ribbon": "Live Grand Prix 開催中",
      "art": "assets/wallpaper-megu.png",
      "artLabel": "school idol show",
      "placeholder": true,
      "placeholderText": "抽卡模块还没有内容，先作为占位按钮。"
    }
  ],
  "stamina": {
    "label": "PLAY Pt.",
    "value": "120 / 120",
    "percent": 100
  },
  "shortcuts": [
    {
      "label": "OC展示",
      "icon": "user",
      "section": "oc",
      "dot": true
    },
    {
      "label": "小说存档",
      "icon": "note",
      "section": "novels",
      "dot": true
    },
    {
      "label": "约稿展示",
      "icon": "star",
      "section": "commissions",
      "dot": true
    },
    {
      "label": "相册",
      "icon": "image",
      "section": "gallery"
    },
    {
      "label": "日志",
      "icon": "book",
      "section": "notes"
    },
    {
      "label": "关于",
      "icon": "heart",
      "section": "about"
    },
    {
      "label": "链接",
      "icon": "link",
      "section": "links"
    },
    {
      "label": "更多",
      "icon": "grid4",
      "action": "quick-panel"
    }
  ],
  "quickPanel": [
    {
      "label": "内容编辑",
      "icon": "edit",
      "action": "editor"
    },
    {
      "label": "关于本站",
      "icon": "user",
      "section": "about"
    },
    {
      "label": "全部链接",
      "icon": "link",
      "section": "links"
    },
    {
      "label": "回到主页",
      "icon": "home",
      "action": "home"
    }
  ],
  "sections": {
    "notes": {
      "eyebrow": "NOTES",
      "title": "日志 / 近况",
      "subtitle": "一些正在发生的事，和一些还没想明白的念头。",
      "tabs": [
        "全部"
      ],
      "cards": []
    },
    "gallery": {
      "eyebrow": "GALLERY",
      "title": "相册",
      "subtitle": "给图片、截图和想收藏的东西留一点位置。",
      "tabs": [
        "全部",
        "截图",
        "收藏"
      ],
      "cards": [
        {
          "category": "截图",
          "title": "首页参考",
          "desc": "Link!Like! 的首页截图。这里的卡片先使用渐变占位，之后可以换成图片。",
          "meta": "参考图 · 占位",
          "tags": [
            "UI",
            "参考"
          ],
          "status": "SAMPLE",
          "accent": "sky",
          "href": ""
        },
        {
          "category": "收藏",
          "title": "一张还没放进去的图",
          "desc": "把这里换成你真正想展示的图片或作品封面。",
          "meta": "占位卡片",
          "tags": [
            "图片"
          ],
          "status": "PLACEHOLDER",
          "accent": "rose",
          "href": ""
        }
      ]
    },
    "links": {
      "eyebrow": "LINKS",
      "title": "链接",
      "subtitle": "找到我的地方。先把占位链接替换成你自己的。",
      "tabs": [
        "全部"
      ],
      "cards": []
    },
    "about": {
      "eyebrow": "ABOUT",
      "title": "关于",
      "subtitle": "这个人和这个网站。",
      "tabs": [
        "全部"
      ],
      "cards": []
    },
    "oc": {
      "eyebrow": "ORIGINAL CHARACTERS",
      "title": "OC 展示",
      "subtitle": "我创造的角色，以及他们的故事与图集。",
      "tabs": [],
      "cards": [
        {
          "title": "OC 01 · 未命名角色",
          "desc": "角色的名字、身份、性格和设定会放在这里。点开后可继续扩展成完整人物档案与多图画廊。",
          "meta": "人物档案 · 占位",
          "tags": [
            "占位",
            "待补充"
          ],
          "status": "MAIN",
          "accent": "mint",
          "href": ""
        }
      ]
    },
    "commissions": {
      "eyebrow": "COMMISSIONS",
      "title": "约稿展示",
      "subtitle": "我收到的稿件与画师信息。标签可以按自己需要自由增加。",
      "tabs": [],
      "cards": [
        {
          "title": "约稿 01 · 待上传",
          "desc": "还没有上传稿件。点上面的「上传稿件」可以一次选择多张图片，再填标题和自定义标签。",
          "meta": "尚未上传 · 占位",
          "tags": [
            "占位",
            "图片"
          ],
          "status": "WAIT",
          "accent": "rose",
          "href": ""
        },
        {
          "title": "约稿 02 · 示例标签",
          "desc": "上传后每张稿件可以设置自己的标签，比如画风、角色或完成日期。",
          "meta": "自定义标签 · 占位",
          "tags": [
            "自定义标签",
            "待补"
          ],
          "status": "SAMPLE",
          "accent": "sunset",
          "href": ""
        },
        {
          "title": "约稿 03 · 瀑布流",
          "desc": "卡片模式带标题和标签；大图模式只保留完整图片和白边框。",
          "meta": "两种视图 · 占位",
          "tags": [
            "卡片视图",
            "大图视图"
          ],
          "status": "GUIDE",
          "accent": "sky",
          "href": ""
        }
      ]
    },
    "novels": {
      "eyebrow": "STORY ARCHIVE",
      "title": "小说存档",
      "subtitle": "我写的长篇、短篇与草稿。之后每一部都可以有目录和章节阅读页。",
      "tabs": [
        "全部",
        "连载中"
      ],
      "cards": [
        {
          "category": "连载中",
          "title": "1-1",
          "desc": "这里会放标题、简介和目录。点开后可以继续进入章节阅读。",
          "meta": "连载中 · 占位",
          "tags": [
            "长篇小说",
            "待写"
          ],
          "status": "SERIAL",
          "accent": "lavender",
          "href": ""
        }
      ]
    }
  }
};
