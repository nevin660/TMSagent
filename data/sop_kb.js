window.TMS_SOP_KB = {
  "meta": {
    "title": "昆泰芯 TMS & DAS 系统交互式操作手册",
    "version": "2026.12",
    "manualCount": 10,
    "sopCount": 56,
    "sourceNote": "整理自昆泰芯 TMS 系统全套 10 本官方操作指导书及程序管理流程图"
  },
  "categories": [
    {
      "id": "all",
      "name": "全部模块",
      "icon": "layers",
      "desc": "涵盖 TMS、DAS 与生产异常管理全套操作手册"
    },
    {
      "id": "基础功能与主数据",
      "name": "基础功能与主数据",
      "icon": "building",
      "manual": "TMS 基础功能操作手册 Rev1.0"
    },
    {
      "id": "程序管理与发放",
      "name": "程序管理与发放",
      "icon": "cpu",
      "manual": "程序管理操作手册 Rev1.1"
    },
    {
      "id": "生产与良率报告",
      "name": "生产与良率报告",
      "icon": "factory",
      "manual": "生产管理操作手册 Rev1.0"
    },
    {
      "id": "品质与数据卡控",
      "name": "品质与数据卡控",
      "icon": "shield",
      "manual": "品质管理操作手册 Rev1.0"
    },
    {
      "id": "硬件与设备管理",
      "name": "硬件与设备管理",
      "icon": "wrench",
      "manual": "硬件设备操作手册 Rev2.0"
    },
    {
      "id": "系统与审核流程",
      "name": "系统与审核流程",
      "icon": "check-circle",
      "manual": "审核流程操作手册 Rev1.0"
    },
    {
      "id": "统计分析与MAP",
      "name": "统计分析与MAP",
      "icon": "bar-chart",
      "manual": "统计分析操作手册 Rev1.0"
    },
    {
      "id": "生产异常管理",
      "name": "生产异常管理",
      "icon": "alert-triangle",
      "manual": "生产异常管理系统操作手册 V1.0"
    },
    {
      "id": "DAS 数据分析",
      "name": "DAS 数据分析",
      "icon": "activity",
      "manual": "DAS 操作手册 Rev3.0"
    },
    {
      "id": "GRR 量具分析",
      "name": "GRR 量具分析",
      "icon": "sliders",
      "manual": "GRR 操作手册 Rev2.0"
    }
  ],
  "quickPrompts": [
    "新建产品型号的前置流程与操作手法是什么？",
    "测试程序发布（Release Form）并提交签核发放工厂怎么做？",
    "如何配置 SYL & SBL 良率与 Bin 失效率卡控规则？",
    "工厂提交低良率异常后，TE 怎么分析处理并结案？",
    "怎么做 GRR 量具重复性分析？样品数量和评判标准是什么？",
    "晶圆 DPAT 和 GDBN 坏邻分析怎么配置和导出 Wafer Map？",
    "Socket、探针卡、测试板请购收料后怎么入库？",
    "DAS 怎么合并（MergeFile）或按 Site 拆分测试数据？",
    "SPL 参数卡控出现 NoDATA、NoSPLSpec、Item Miss 是什么原因？",
    "怎么配置系统审核流程？One、Or、Parallel、Notice 有何区别？"
  ],
  "entries": [
    {
      "id": "base-env-login",
      "category": "基础功能与主数据",
      "system": "TMS 系统",
      "manual": "TMS 基础功能操作手册 Rev1.0",
      "title": "TMS 系统浏览器环境配置与登录切换",
      "menuPath": "浏览器地址栏 → TMS 登录页 → 右上角语言/账户设置",
      "keywords": [
        "登录",
        "浏览器",
        "环境要求",
        "分辨率",
        "Chrome",
        "Edge",
        "IE",
        "中英文切换",
        "语言",
        "打不开",
        "显示异常"
      ],
      "intents": [
        "TMS系统用什么浏览器登录",
        "页面显示异常怎么解决",
        "怎么切换中英文界面"
      ],
      "summary": "TMS 系统基于 B/S 架构设计，无需安装本地客户端，直接通过浏览器登录即可进行芯片测试全流程管控。",
      "prerequisites": [
        "已获取管理员分配的 TMS 登录账号与密码"
      ],
      "steps": [
        "确认客户端电脑显示器分辨率设置为 1024×768 或以上。",
        "打开 Google Chrome 或 Microsoft Edge 浏览器（系统明确不推荐使用 IE 浏览器，以免产生页面排版或按钮点击异常）。",
        "在浏览器地址栏输入公司部署的 TMS 系统网址，输入账号、密码完成登录。",
        "登录后可在页面右上角切换中文/英文界面语言，在【我的事项】查看当前账号待办任务。"
      ],
      "notes": [
        "若使用非 Chrome/Edge 浏览器出现按钮无响应或表格错位，请优先切换至 Chrome 最新版重试。"
      ],
      "images": [
        {
          "src": "assets/pages/base/p4.webp",
          "caption": "TMS 基础功能模块概览 (P4)"
        }
      ],
      "related": [
        "base-org-company",
        "base-eng-overview"
      ]
    },
    {
      "id": "base-org-company",
      "category": "基础功能与主数据",
      "system": "TMS 系统",
      "manual": "TMS 基础功能操作手册 Rev1.0",
      "title": "组织架构维护（一）：创建与管理公司信息",
      "menuPath": "公司管理 → 组织管理 → 公司信息",
      "keywords": [
        "公司信息",
        "组织管理",
        "公司代码",
        "公司简称",
        "组织架构"
      ],
      "intents": [
        "怎么创建公司信息",
        "组织管理维护顺序是什么",
        "如何修改或删除公司信息"
      ],
      "summary": "组织管理的第一步，用于维护公司主体基础档案（维护顺序：公司信息 → 部门信息 → 职务信息 → 人员信息）。",
      "prerequisites": [
        "具备公司管理模块操作权限"
      ],
      "steps": [
        "进入菜单【公司管理 → 组织管理 → 公司信息】。",
        "新建：点击【新建】按钮，填写公司代码、公司简称、公司全称、网址等信息，点击【保存】。",
        "查看：在公司信息列表页查看基础信息，点击【查看/管理】按钮查看完整详情。",
        "修改：进入维护页面点击【编辑】按钮，更新字段后点击【保存】，列表与详情页将同步更新。",
        "删除：在维护信息页面点击【删除】按钮，在弹出的确认提示框中点击确认即可删除。"
      ],
      "notes": [
        "组织架构必须按「公司 → 部门 → 职务 → 人员」顺序依次建立，后续模块引用前置数据。"
      ],
      "images": [
        {
          "src": "assets/pages/base/p5.webp",
          "caption": "公司信息创建与查看 (P5)"
        },
        {
          "src": "assets/pages/base/p6.webp",
          "caption": "公司信息编辑维护 (P6)"
        }
      ],
      "related": [
        "base-org-dept",
        "base-org-role",
        "base-org-staff"
      ]
    },
    {
      "id": "base-org-dept",
      "category": "基础功能与主数据",
      "system": "TMS 系统",
      "manual": "TMS 基础功能操作手册 Rev1.0",
      "title": "组织架构维护（二）：创建与管理部门信息",
      "menuPath": "公司管理 → 组织管理 → 部门信息",
      "keywords": [
        "部门信息",
        "新建部门",
        "部门代码",
        "组织管理"
      ],
      "intents": [
        "怎么添加部门",
        "部门代码在哪里配置"
      ],
      "summary": "维护公司下属各业务部门（如测试工程部、品质部、运营部等），供创建职务与签核组时选择。",
      "prerequisites": [
        "已完成【公司信息】创建"
      ],
      "steps": [
        "进入菜单【公司管理 → 组织管理 → 部门信息】。",
        "新建：点击【新建】按钮，填写部门名称和部门代码（如有上级部门则按层级选择），点击【保存】。",
        "查看与修改：在部门列表点击【查看】可浏览详情；在查看页或维护页点击【修改】按钮即可编辑并保存。",
        "删除：进入维护信息页面点击【删除】按钮，确认弹窗提示后完成删除。"
      ],
      "notes": [
        "部门层级关系会影响后续创建职务时的「汇报上级」归属。"
      ],
      "images": [
        {
          "src": "assets/pages/base/p7.webp",
          "caption": "部门信息新建页面 (P7)"
        },
        {
          "src": "assets/pages/base/p8.webp",
          "caption": "部门信息查看与修改 (P8)"
        }
      ],
      "related": [
        "base-org-company",
        "base-org-role"
      ]
    },
    {
      "id": "base-org-role",
      "category": "基础功能与主数据",
      "system": "TMS 系统",
      "manual": "TMS 基础功能操作手册 Rev1.0",
      "title": "组织架构维护（三）：创建职务信息与汇报关系",
      "menuPath": "公司管理 → 组织管理 → 职务信息",
      "keywords": [
        "职务信息",
        "岗位",
        "上级经理",
        "汇报上级",
        "职务代码"
      ],
      "intents": [
        "怎么配置职务和上级汇报关系",
        "新建人员时没有职务可选怎么办"
      ],
      "summary": "创建岗位职务并绑定所属部门与上级经理，供创建人员档案时选定职务。",
      "prerequisites": [
        "已完成【部门信息】创建"
      ],
      "steps": [
        "进入菜单【公司管理 → 组织管理 → 职务信息】。",
        "新建：点击【新建】按钮，选择所属部门，填写职务名称、职务代码，并选择上级经理信息（汇报上级对应当前所建部门的上级部门）。",
        "点击【保存】完成职务建档。",
        "查看/修改/删除：在职务列表点击【查看】进入详情；在查看页或维护页点击【修改】更新保存；在维护页点击【删除】并确认即可移除。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/base/p9.webp",
          "caption": "职务信息新建与汇报上级配置 (P9)"
        }
      ],
      "related": [
        "base-org-dept",
        "base-org-staff"
      ]
    },
    {
      "id": "base-org-staff",
      "category": "基础功能与主数据",
      "system": "TMS 系统",
      "manual": "TMS 基础功能操作手册 Rev1.0",
      "title": "组织架构维护（四）：创建内部人员信息与关联账号",
      "menuPath": "公司管理 → 组织管理 → 人员信息",
      "keywords": [
        "人员信息",
        "员工建档",
        "负责人",
        "关联账号",
        "手机号"
      ],
      "intents": [
        "怎么添加系统人员信息",
        "新建项目时找不到负责人怎么处理"
      ],
      "summary": "维护内部员工档案并关联系统登录账号与职务，用于在项目、测试程序、审核流程中指派负责人。",
      "prerequisites": [
        "已完成【职务信息】创建及系统登录账号开通"
      ],
      "steps": [
        "进入菜单【公司管理 → 组织管理 → 人员信息】。",
        "新建：点击【新建】按钮，填写员工姓名、选择所属职务、选择关联的使用账号、填写手机号及邮箱等基础信息。",
        "点击【保存】完成人员创建。",
        "查看/修改/删除：在列表页点击【查看】查阅详情；在查看页或维护页点击【修改】变更信息；在维护页点击【删除】移除无效人员。"
      ],
      "notes": [
        "新建产品项目、配置程序签核人员或指派审核节点前，相关工程师必须已在此处完成人员信息建档。"
      ],
      "images": [
        {
          "src": "assets/pages/base/p11.webp",
          "caption": "人员信息新建界面 (P11)"
        },
        {
          "src": "assets/pages/base/p12.webp",
          "caption": "人员信息修改与删除 (P12)"
        }
      ],
      "related": [
        "base-org-role",
        "base-project-wafer-chip-part",
        "audit-flow-setup"
      ]
    },
    {
      "id": "base-supplier",
      "category": "基础功能与主数据",
      "system": "TMS 系统",
      "manual": "TMS 基础功能操作手册 Rev1.0",
      "title": "维护供应商档案、联系人及发货地址",
      "menuPath": "公司管理 → 供应商",
      "keywords": [
        "供应商",
        "厂商",
        "发货地址",
        "供应商联系人",
        "供应商代码"
      ],
      "intents": [
        "怎么新增供应商信息",
        "怎么给供应商添加联系人和发货地址"
      ],
      "summary": "维护硬件及外协供应商基础资料、联系人和收发货地址，供创建硬件设备及请购订单时关联。",
      "prerequisites": [
        "具备公司管理权限"
      ],
      "steps": [
        "进入菜单【公司管理 → 供应商】。",
        "新建供应商：点击【新建】按钮，填写供应商简称、供应商全称、公司代码、供应商地址、供应商类型等信息并保存。",
        "维护联系人与发货地址：在供应商列表找到已创建的供应商，点击【管理】按钮进入详情维护页。",
        "在管理页子标签中分别点击【新建】添加供应商联系人和发货地址，也可对已有联系人和地址执行修改或删除。"
      ],
      "notes": [
        "如果是测试机、板卡、Handler 专用设备供应商，还可在【硬件设备 → 设备管理 → 设备供应商】中分类维护。"
      ],
      "images": [
        {
          "src": "assets/pages/base/p13.webp",
          "caption": "供应商新建流程 (P13)"
        },
        {
          "src": "assets/pages/base/p14.webp",
          "caption": "供应商联系人与发货地址维护 (P14)"
        }
      ],
      "related": [
        "hw-equip-supplier",
        "hw-lifecycle"
      ]
    },
    {
      "id": "base-customer",
      "category": "基础功能与主数据",
      "system": "TMS 系统",
      "manual": "TMS 基础功能操作手册 Rev1.0",
      "title": "维护客户信息、客户联系人及发货地址",
      "menuPath": "公司管理 → 客户信息",
      "keywords": [
        "客户信息",
        "客户代码",
        "客户简称",
        "发货地址",
        "客户联系人"
      ],
      "intents": [
        "怎么新建客户档案",
        "配置SYL/SBL时选不到客户怎么办"
      ],
      "summary": "创建客户主数据及配套联系人、发货地址，供产品项目与品质数据卡控（如 SYL&SBL）关联选择。",
      "prerequisites": [
        "具备公司管理权限"
      ],
      "steps": [
        "进入菜单【公司管理 → 客户信息】。",
        "点击【新建】按钮，填写客户代码（必填）、客户简称（必填，不超过 10 个字符）、客户全称、类型、状态（如 Active）及备注，点击【保存】。",
        "返回客户列表，点击对应客户行的【管理】按钮进入编辑管理界面。",
        "切换至【联系人】或【发货地址】子栏位，点击【新建】录入客户联系人姓名、职务、电话、邮箱及收货地址，支持随时修改或删除。"
      ],
      "notes": [
        "客户简称为必填项且长度上限为 10 个字符，超出将无法保存。"
      ],
      "images": [
        {
          "src": "assets/pages/base/p15.webp",
          "caption": "客户信息必填字段与联系人管理 (P15)"
        }
      ],
      "related": [
        "qual-product-syl-sbl"
      ]
    },
    {
      "id": "base-eng-overview",
      "category": "基础功能与主数据",
      "system": "TMS 系统",
      "manual": "TMS 基础功能操作手册 Rev1.0",
      "title": "新产品主数据建档全流程（产品线/封装 → 项目 → 晶圆 → 芯片 → 产品型号）",
      "menuPath": "测试工程 → 产品信息 → 封装信息 / 产品线 / 项目名称 / 晶圆型号 / 芯片型号 / 产品型号",
      "keywords": [
        "新产品建档",
        "产品信息流程",
        "产品型号",
        "晶圆型号",
        "芯片型号",
        "封装信息",
        "产品线",
        "项目名称",
        "建档顺序"
      ],
      "intents": [
        "怎么新建一个新产品型号",
        "创建产品信息的前置步骤和顺序是什么",
        "为什么不能直接新建产品型号"
      ],
      "summary": "TMS 测试工程核心主数据链路：必须先完成「产品线」与「封装信息」维护，再创建「项目名称」，并在项目内依次创建「晶圆信息 → 芯片信息 → 产品信息」。",
      "prerequisites": [
        "已在【公司管理 → 组织管理 → 人员信息】维护好各部门负责人"
      ],
      "steps": [
        "第一步（维护封装信息）：进入【测试工程 → 产品信息 → 封装信息】，点击【新增】，填写封装名称（必填）、封装代码、后缀名（必填）、规格型号，上传封装图片/附件后保存。",
        "第二步（维护产品线）：进入【测试工程 → 产品信息 → 产品线】，点击【新增】，输入产品线名称、产品线类型、业务负责人及邮箱后保存。",
        "第三步（新建项目名称）：进入【测试工程 → 产品信息 → 项目名称】，点击【新增】，选择已建好的产品线及各部门负责人并保存。",
        "第四步（创建晶圆型号）：在【项目名称】列表点击对应项目的【管理】按钮进入项目管理页，首先新增【晶圆信息】（供新建芯片时关联）。",
        "第五步（创建芯片型号）：在同一项目管理页（或【测试工程 → 产品信息 → 芯片型号】）点击新建芯片，选择上一步创建的晶圆，输入芯片型号并保存。",
        "第六步（创建产品型号）：在项目管理页最后创建【产品信息】（关联芯片型号与封装名称）。完成后可在【晶圆型号 / 芯片型号 / 产品型号】菜单列表中统一查看与维护。"
      ],
      "notes": [
        "严格遵循依赖链：（产品线 + 封装信息）→ 项目名称 → 晶圆型号 → 芯片型号 → 产品型号；若缺少上游记录，下拉框将无法选到对应项。",
        "产品型号命名请保持标准规范，后续在【生产异常管理系统】立案时产品型号不能附带额外备注后缀，否则无法自动匹配负责 TE。"
      ],
      "images": [
        {
          "src": "assets/pages/base/p15.webp",
          "caption": "产品信息建档依赖流程图 (P15 下半部分)"
        },
        {
          "src": "assets/pages/base/p21.webp",
          "caption": "项目管理页内创建晶圆/芯片/产品 (P21)"
        },
        {
          "src": "assets/pages/base/p23.webp",
          "caption": "晶圆、芯片与产品信息汇总展示 (P23)"
        }
      ],
      "related": [
        "base-pkg",
        "base-prodline",
        "base-project-wafer-chip-part",
        "prog-release-create"
      ]
    },
    {
      "id": "base-pkg",
      "category": "基础功能与主数据",
      "system": "TMS 系统",
      "manual": "TMS 基础功能操作手册 Rev1.0",
      "title": "维护芯片封装信息（Package）",
      "menuPath": "测试工程 → 产品信息 → 封装信息",
      "keywords": [
        "封装信息",
        "封装名称",
        "封装代码",
        "后缀名",
        "规格型号",
        "Package",
        "QFN",
        "SOP",
        "BGA"
      ],
      "intents": [
        "怎么新增封装类型",
        "封装信息哪些字段是必填的"
      ],
      "summary": "维护半导体封装规格档案（含封装图纸与附件），供新建产品型号时绑定封装。",
      "prerequisites": [
        "具备测试工程模块权限"
      ],
      "steps": [
        "进入菜单【测试工程 → 产品信息 → 封装信息】。",
        "点击【新增】按钮，填写封装名称（必填）、封装代码、后缀名（必填）、规格型号，并按需上传封装图片和规格附件，点击【保存】。",
        "在封装信息列表点击【查看】可查阅详情；在查看页或维护页点击【修改】编辑保存；在维护页点击【删除】确认删除。"
      ],
      "notes": [
        "「封装名称」与「后缀名」均为必填字段。"
      ],
      "images": [
        {
          "src": "assets/pages/base/p16.webp",
          "caption": "封装信息新增页面 (P16)"
        },
        {
          "src": "assets/pages/base/p17.webp",
          "caption": "封装信息修改与删除 (P17)"
        }
      ],
      "related": [
        "base-eng-overview",
        "base-project-wafer-chip-part"
      ]
    },
    {
      "id": "base-prodline",
      "category": "基础功能与主数据",
      "system": "TMS 系统",
      "manual": "TMS 基础功能操作手册 Rev1.0",
      "title": "维护产品线信息",
      "menuPath": "测试工程 → 产品信息 → 产品线",
      "keywords": [
        "产品线",
        "业务负责人",
        "产品线类型"
      ],
      "intents": [
        "怎么添加新的产品线",
        "在哪里修改产品线负责人"
      ],
      "summary": "配置公司产品线分类及对应业务负责人邮箱，供新建测试工程项目时归类选择。",
      "prerequisites": [
        "相关业务负责人已在【人员信息】建档"
      ],
      "steps": [
        "进入菜单【测试工程 → 产品信息 → 产品线】。",
        "点击【新增】按钮，输入产品线名称、产品线类型、选择业务负责人并填写邮箱，点击【保存】。",
        "在列表页点击【查看】可查看详情；通过查看页或维护页点击【修改】变更内容；在维护页点击【删除】移除。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/base/p18.webp",
          "caption": "产品线新增操作 (P18)"
        }
      ],
      "related": [
        "base-eng-overview",
        "base-project-wafer-chip-part"
      ]
    },
    {
      "id": "base-project-wafer-chip-part",
      "category": "基础功能与主数据",
      "system": "TMS 系统",
      "manual": "TMS 基础功能操作手册 Rev1.0",
      "title": "在项目中创建与查询晶圆型号、芯片型号及产品型号",
      "menuPath": "测试工程 → 产品信息 → 项目名称 / 晶圆型号 / 芯片型号 / 产品型号",
      "keywords": [
        "项目名称",
        "晶圆型号",
        "芯片型号",
        "产品型号",
        "Wafer",
        "Die",
        "Part Number"
      ],
      "intents": [
        "怎么在项目下添加晶圆和芯片型号",
        "建好的产品型号在哪里查看和修改"
      ],
      "summary": "通过项目管理页面一站式建立晶圆、芯片与产品型号三级档案，并在各独立型号列表中查询维护。",
      "prerequisites": [
        "已创建【产品线】与【封装信息】"
      ],
      "steps": [
        "进入【测试工程 → 产品信息 → 项目名称】，点击【新增】，选择产品线与各部门负责人并保存。",
        "在项目名称列表找到该项目，点击【管理】按钮进入项目详情管理页。",
        "在管理页内按顺序点击新增：① 新建【晶圆信息】 → ② 新建【芯片信息】（关联刚建的晶圆） → ③ 新建【产品信息】（关联芯片与封装）。",
        "单独查看与维护：进入【晶圆型号】菜单可查看和修改已建晶圆；进入【芯片型号】菜单可新建（选晶圆填型号）、查看和修改芯片；进入【产品型号】菜单可点击【查看】核对已建成的产品型号详情。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/base/p20.webp",
          "caption": "新建项目名称 (P20)"
        },
        {
          "src": "assets/pages/base/p22.webp",
          "caption": "依次创建晶圆、芯片与产品型号 (P22)"
        },
        {
          "src": "assets/pages/base/p24.webp",
          "caption": "芯片型号与产品型号列表页面 (P24)"
        }
      ],
      "related": [
        "base-eng-overview",
        "prog-release-create"
      ]
    },
    {
      "id": "prog-flow-overview",
      "category": "程序管理与发放",
      "system": "TMS 系统",
      "manual": "程序管理操作手册 Rev1.1",
      "title": "测试程序管理与发放（Test Release）全流程规划与闭环说明",
      "menuPath": "程序管理 → 配置管理 / 程序项目 / 内部-待处理 / 项目记录",
      "keywords": [
        "程序管理流程",
        "流程图",
        "Test Release",
        "Release Form",
        "发布测试程序",
        "测试程序发布",
        "程序发放流程",
        "提交签核",
        "发给工厂",
        "发放工厂",
        "程序升级",
        "Offload",
        "闭环"
      ],
      "intents": [
        "测试程序从新建到发放到工厂的完整流程是什么",
        "发布测试程序并提交签核发给工厂怎么做",
        "程序管理模块需要先配置什么"
      ],
      "summary": "涵盖基础配置 6 大项与程序项目从草稿、TestSpec、Checklist 审查、部门签核、发放工厂（Offload）到工厂验收及内部结案确认的完整闭环。",
      "prerequisites": [
        "已完成产品型号与测试工厂信息建档"
      ],
      "steps": [
        "阶段一【基础配置（首次使用配置一次）】：依次在【程序管理 → 配置管理】维护 ① 测试次序（CP1/FT1 等）→ ② 程序阶段与变更等级（工程/量产 + Change Criticality）→ ③ 测试温度 → ④ 文档控制（各阶段必传/选传文档）→ ⑤ 检查清单（Review Checklist）→ ⑥ 签核配置（各阶段签核部门）→ ⑦ 程序处置规则。",
        "阶段二【新建项目与文档准备】：在【程序项目 → 项目管理】新建程序项目（可保存草稿或修改），提交后创建并激活【测试规格 TestSpec】，补充上传【Document】与填写【Release Form】，生成 Release Form Report。",
        "阶段三【Checklist 审查】：指定审查者，在【我的事项 → 程序发放】执行 ReviewCheckList 审查；若 Fail 则退回审查修改，若 Pass 则节点自动推进至 `Group signoff`。",
        "阶段四【多部门签核（Approval & Sign-off）】：新增签核人员，各部门工程师在 `My approval list` 签核；若 Rejected 则按意见修改重提，全部 Approved 后节点自动推进至 `Offload`。",
        "阶段五【发放工厂与验收结案】：执行 `New Offload` 提交发放至目标测试厂 → 工厂下载程序并点击【验收通知】反馈（若工厂 Rejected 则内部处置并重发；若工厂 Accept 则进入内部结案确认 `Internal Confirm`）→ 内部确认拒绝则回退至发放工厂节点重发，内部 Confirmed 则流程正式结束（每次升级均生成新的发放历史记录）。"
      ],
      "notes": [
        "点击下方流程图可放大查看《TMS 程序管理规划》官方高清完整状态流转图。"
      ],
      "images": [
        {
          "src": "assets/pages/prog/flowchart.webp",
          "caption": "TMS 程序管理规划完整流程图（基础配置 + 程序项目闭环流程）"
        },
        {
          "src": "assets/pages/prog/p4.webp",
          "caption": "程序管理模块导航与主干流程 (P4)"
        }
      ],
      "related": [
        "prog-cfg-order",
        "prog-release-create",
        "prog-review-signoff",
        "prog-offload-factory"
      ]
    },
    {
      "id": "prog-cfg-order",
      "category": "程序管理与发放",
      "system": "TMS 系统",
      "manual": "程序管理操作手册 Rev1.1",
      "title": "配置测试次序（CP1/CP2、FT1/FT2）",
      "menuPath": "程序管理 → 配置管理 → 测试次序",
      "keywords": [
        "测试次序",
        "CP1",
        "CP2",
        "CP3",
        "FT1",
        "FT2",
        "FT3",
        "CP-Site",
        "FT-Site",
        "站别"
      ],
      "intents": [
        "怎么添加CP1或FT1测试次序",
        "填写Release Form时没有测试站别次序怎么配"
      ],
      "summary": "定义测试程序的测试站别次序（如 CP1/CP2/CP3、FT1/FT2/FT3），供新增 Release Form 时下拉选择。",
      "prerequisites": [
        "具备程序管理配置权限"
      ],
      "steps": [
        "进入菜单【程序管理 → 配置管理 → 测试次序】。",
        "点击【新建】按钮，选择站点类型（`CP-Site` 或 `FT-Site`）。",
        "填写测试次序名称（如 `CP1`、`CP2` 或 `FT1`、`FT2`）及排序号，点击【保存】。",
        "后续可在测试次序列表中查看，或点击列表右侧【修改】、【删除】按钮维护。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/prog/p5.webp",
          "caption": "新建与修改测试次序 (P5)"
        }
      ],
      "related": [
        "prog-cfg-stage-temp",
        "prog-release-create"
      ]
    },
    {
      "id": "prog-cfg-stage-temp",
      "category": "程序管理与发放",
      "system": "TMS 系统",
      "manual": "程序管理操作手册 Rev1.1",
      "title": "配置程序阶段（Change Criticality）与测试温度",
      "menuPath": "程序管理 → 配置管理 → 程序阶段 / 测试温度",
      "keywords": [
        "程序阶段",
        "Change Criticality",
        "变更类型",
        "工程",
        "量产",
        "测试温度",
        "常温",
        "高温",
        "低温"
      ],
      "intents": [
        "怎么配置程序阶段和变更等级",
        "怎么添加测试温度选项"
      ],
      "summary": "定义程序所处阶段（如工程、量产）对应的变更重要度（如新建、版本变更、程序优化）以及测试温度字典。",
      "prerequisites": [
        "具备程序管理配置权限"
      ],
      "steps": [
        "配置程序阶段：进入【程序管理 → 配置管理 → 程序阶段】，点击【新建】，填写阶段名称（如工程、量产）、变更类型（`Change Criticality`，如新建、版本变更、程序优化）及排序号，点击【保存】。",
        "配置测试温度：进入【程序管理 → 配置管理 → 测试温度】，点击【新建】，填写测试温度值（如 25℃、85℃、-40℃ 等）和排序号，点击【保存】。",
        "两项配置均可在各自列表中直接执行查看、修改与删除操作。"
      ],
      "notes": [
        "此处定义的「阶段」与「Change Criticality」将直接决定后续【文档控制】、【检查清单】和【签核配置】的匹配规则。"
      ],
      "images": [
        {
          "src": "assets/pages/prog/p7.webp",
          "caption": "程序阶段与测试温度配置 (P7)"
        }
      ],
      "related": [
        "prog-cfg-doc",
        "prog-cfg-checklist",
        "prog-cfg-signoff"
      ]
    },
    {
      "id": "prog-cfg-doc",
      "category": "程序管理与发放",
      "system": "TMS 系统",
      "manual": "程序管理操作手册 Rev1.1",
      "title": "配置文档控制（设置各阶段必传/选传文件模板）",
      "menuPath": "程序管理 → 配置管理 → 文档控制",
      "keywords": [
        "文档控制",
        "必传文件",
        "Required",
        "Optional",
        "None",
        "Release Form模板"
      ],
      "intents": [
        "怎么设置程序发布必须上传哪些文档",
        "文档控制里的Required和Optional怎么配"
      ],
      "summary": "按程序阶段定义 Release Form 模板中各类文档或字段的必填性（必填 Required / 选填 Optional / 隐藏 None）。",
      "prerequisites": [
        "已完成【程序阶段】配置"
      ],
      "steps": [
        "进入菜单【程序管理 → 配置管理 → 文档控制】。",
        "点击【新建】按钮，选择适用【阶段】，填写排序号。",
        "针对各项相关文件或表单信息设定管控级别：`Required`（必须上传/必填）、`Optional`（可选上传/选填）、`None`（不显示此项信息），点击【保存】。",
        "在阶段列表页点击【管理】按钮可查看详细配置，在查看页或维护页点击【修改】或【删除】进行调整。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/prog/p8.webp",
          "caption": "文档控制新建与必填性定义 (P8)"
        },
        {
          "src": "assets/pages/prog/p9.webp",
          "caption": "文档控制修改与删除 (P9)"
        }
      ],
      "related": [
        "prog-cfg-stage-temp",
        "prog-release-create"
      ]
    },
    {
      "id": "prog-cfg-checklist",
      "category": "程序管理与发放",
      "system": "TMS 系统",
      "manual": "程序管理操作手册 Rev1.1",
      "title": "配置程序审查检查清单（Review Checklist 模板）",
      "menuPath": "程序管理 → 配置管理 → 检查清单",
      "keywords": [
        "检查清单",
        "Checklist",
        "ReviewCheckList",
        "审查项",
        "复制清单"
      ],
      "intents": [
        "怎么配置程序发放前的Checklist检查项",
        "如何快速复制生成新的检查清单"
      ],
      "summary": "按阶段与变更类型配置程序发布前必须逐项核对的 Review Checklist 条目。",
      "prerequisites": [
        "已完成【程序阶段】与 Change Criticality 配置"
      ],
      "steps": [
        "进入菜单【程序管理 → 配置管理 → 检查清单】。",
        "新建条目：点击【新建】，选择所属【阶段】和【Change Criticality】，填写检查项目名称、选择评判选项、填写检查描述与排序号，点击【保存】。",
        "快速复制：对相似阶段的检查项，可在列表中点击【复制】，微调内容后保存即可快速生成新记录。",
        "修改与删除：在审查清单列表点击【修改】更新保存，或在维护页点击【删除】确认移除。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/prog/p10.webp",
          "caption": "检查清单新建配置 (P10)"
        },
        {
          "src": "assets/pages/prog/p11.webp",
          "caption": "检查清单复制与列表维护 (P11)"
        }
      ],
      "related": [
        "prog-review-signoff"
      ]
    },
    {
      "id": "prog-cfg-signoff",
      "category": "程序管理与发放",
      "system": "TMS 系统",
      "manual": "程序管理操作手册 Rev1.1",
      "title": "配置程序签核组与签核部门（Approval & Sign-off 配置）",
      "menuPath": "程序管理 → 配置管理 → 签核配置",
      "keywords": [
        "签核配置",
        "审批部门",
        "Approval Group",
        "Sign-off",
        "工程签核",
        "量产签核",
        "作废"
      ],
      "intents": [
        "怎么设置不同阶段的程序由哪些部门签核",
        "如何配置量产程序签核流程"
      ],
      "summary": "按工程、量产、作废等 Phase 建立审批组，并针对不同变更等级设定参与签核的部门及顺序。",
      "prerequisites": [
        "已完成【部门信息】与【程序阶段】配置"
      ],
      "steps": [
        "进入菜单【程序管理 → 配置管理 → 签核配置】。",
        "新建签核大类：点击【新建】，选择 `Phase`（作废 / 工程 / 量产），填写描述并保存。",
        "新增签核部门项目：在列表页或查看页点击【新增】，选择对应的 `Change Criticality`、填写排序号、选择签核【部门】及标题等信息后保存项目。",
        "如需调整，可在查看页点击项目右侧的【修改】或【删除】按钮更新签核部门要求。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/prog/p13.webp",
          "caption": "新建 Phase 签核配置 (P13)"
        },
        {
          "src": "assets/pages/prog/p14.webp",
          "caption": "新增各部门签核项目 (P14)"
        }
      ],
      "related": [
        "prog-review-signoff"
      ]
    },
    {
      "id": "prog-cfg-dispose",
      "category": "程序管理与发放",
      "system": "TMS 系统",
      "manual": "程序管理操作手册 Rev1.1",
      "title": "配置程序发放处置规则",
      "menuPath": "程序管理 → 配置管理 → 程序处置",
      "keywords": [
        "程序处置",
        "Dispose Site",
        "Inner",
        "Site",
        "处置要求"
      ],
      "intents": [
        "程序处置配置是做什么用的",
        "怎么配置程序发放异常或退回时的处置选项"
      ],
      "summary": "定义程序发放与验收各节点的标准处置方式、处置方（内部 Inner / 工厂 Site）及状态流转。",
      "prerequisites": [
        "具备程序管理配置权限"
      ],
      "steps": [
        "进入菜单【程序管理 → 配置管理 → 程序处置】。",
        "点击【新建】，依次填写排序、处置要求、选择适用节点、填写结果、选择 `Dispose Site`（`Inner` 内部 或 `Site` 工厂）并填写处置状态，点击【保存】。",
        "保存后可在程序处置列表点击【查看】核对，或在查看/维护页执行修改与删除。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/prog/p16.webp",
          "caption": "程序处置规则新建页面 (P16)"
        }
      ],
      "related": [
        "prog-offload-factory"
      ]
    },
    {
      "id": "prog-release-create",
      "category": "程序管理与发放",
      "system": "TMS 系统",
      "manual": "程序管理操作手册 Rev1.1",
      "title": "新建测试程序项目、创建测试规格书（TestSpec）并生成 Release Form",
      "menuPath": "程序管理 → 程序项目 → 项目管理（待处理）",
      "keywords": [
        "新建程序项目",
        "测试规格书",
        "TestSpec",
        "Document",
        "Release Form",
        "发放程序表格",
        "上传程序"
      ],
      "intents": [
        "怎么新建测试程序发布项目",
        "在哪里上传测试程序文件和填写Release Form",
        "测试规格书怎么创建和激活"
      ],
      "summary": "发起测试程序发布（Test Release）：创建项目、激活测试规格书、上传程序包及受控文档，并生成 Release Form Report。",
      "prerequisites": [
        "已完成产品型号建档及【程序管理 → 配置管理】基础项设置"
      ],
      "steps": [
        "新建程序项目：进入【程序管理 → 程序项目 → 项目管理】，点击【新建】填写产品、阶段、变更等级等基础信息并保存。",
        "进入项目工作台：在【项目管理 — 待处理】列表中找到刚创建的项目，点击【管理】按钮进入详情填报页。",
        "创建并激活测试规格书（TestSpec）：切换到【测试规格】标签页，点击【新建】建立测试规格书；创建完成后点击【选择】将该测试规格书设为 `Active` 激活状态。",
        "上传受控文档（Document）：在【Document】标签页填写基本信息，并按文档控制要求上传测试程序包及相关附件。",
        "填报并生成 Release Form Report：切换到【Release Form】标签页填写发放程序表格并点击【保存提交】；随后返回文件页面点击【生成 Release Form Report】，系统生成报告后按钮将自动跳转为【新增/变更审查者】。"
      ],
      "notes": [
        "必须先点击【生成 Release Form Report】，系统才会解锁【新增/变更审查者】入口进入审查环节。"
      ],
      "images": [
        {
          "src": "assets/pages/prog/p18.webp",
          "caption": "创建程序项目并在待处理列表进入管理 (P18)"
        },
        {
          "src": "assets/pages/prog/p20.webp",
          "caption": "填写并保存提交 Release Form (P20)"
        },
        {
          "src": "assets/pages/prog/p21.webp",
          "caption": "生成 Release Form Report 并添加审查者 (P21)"
        },
        {
          "src": "assets/pages/prog/p26.webp",
          "caption": "新建并 Active 激活测试规格书 (P26)"
        }
      ],
      "related": [
        "prog-flow-overview",
        "prog-review-signoff",
        "prog-offload-factory"
      ]
    },
    {
      "id": "prog-review-signoff",
      "category": "程序管理与发放",
      "system": "TMS 系统",
      "manual": "程序管理操作手册 Rev1.1",
      "title": "执行程序检查清单审查（Review Checklist）与多级签核（Sign-off）",
      "menuPath": "我的事项 → 程序发放 / My List → my approval list / Approval & Sign-off",
      "keywords": [
        "Review checklist",
        "审查",
        "Group signoff",
        "新增签核",
        "my approval list",
        "Signoff",
        "审批程序"
      ],
      "intents": [
        "审查人员在哪里做程序Checklist审查",
        "怎么添加程序签核工程师并完成Signoff审批"
      ],
      "summary": "完成 Release Form Report 后的两道内部质量门禁：先由审查者完成 Checklist 逐项审查，通过后再由各部门工程师完成 Sign-off 签核。",
      "prerequisites": [
        "已生成 Release Form Report"
      ],
      "steps": [
        "指派审查者：在文件页点击【新增/变更审查者】添加 Checklist 审查人员。",
        "执行 Checklist 审查：审查人通过主界面【我的事项 → 程序发放】进入对应项目的【Review checklist】页面，点击【审查】按钮，逐项评定 `PASS` 或 `FAIL` 并填写 `Remark` 备注。审查全部 `PASS` 后，系统项目 Node 状态自动变更为 `Group signoff`。",
        "指派各部门签核人：进入【批准及审核（Approval & Sign-off）】界面，点击【新增签核】，在 `Sign-off Requirement Information` 页面为各签核部门选择对应工程师。",
        "工程师执行签核：被指派的审批人可在【My List → my approval list】或进入项目的【Approval & Sign-off】界面点击操作按钮（可点 `View` 或 `Link to Test release` 查阅详情），点击【Signoff】完成审批。",
        "自动流转至待发放：当所有 Approver 全部审批通过后，该申请单的 Node 状态会自动变更为 `Offload`（可发放状态）。"
      ],
      "notes": [
        "若 Checklist 审查选 `FAIL` 或签核人选 `Rejected`，发起人需按意见修改信息后重新提交审查/签核。"
      ],
      "images": [
        {
          "src": "assets/pages/prog/p21.webp",
          "caption": "Checklist 审查 PASS 后自动变更为 Group signoff (P21)"
        },
        {
          "src": "assets/pages/prog/p22.webp",
          "caption": "新增签核工程师与执行 Signoff 审批 (P22)"
        },
        {
          "src": "assets/pages/prog/p23.webp",
          "caption": "全员签核完成后状态自动变更为 Offload (P23)"
        }
      ],
      "related": [
        "prog-release-create",
        "prog-offload-factory"
      ]
    },
    {
      "id": "prog-offload-factory",
      "category": "程序管理与发放",
      "system": "TMS 系统",
      "manual": "程序管理操作手册 Rev1.1",
      "title": "发放测试程序至工厂（Offload）、工厂下载验收与记录查询",
      "menuPath": "程序管理 → 程序项目 → 项目管理（程序发放 / 发放历史） / 程序文档 / 项目记录",
      "keywords": [
        "程序发放",
        "Offload",
        "发放工厂",
        "工厂验收",
        "下载程序",
        "验收通知",
        "发放历史",
        "程序文档",
        "签核记录"
      ],
      "intents": [
        "签核通过后怎么把测试程序发给测试厂",
        "工厂端收到程序链接怎么下载和反馈验收结果",
        "在哪里查程序历史版本和签核记录"
      ],
      "summary": "Node 到达 Offload 后将程序正式下发至对应测试厂，由工厂端下载验证并回传验收通知，同时归档完整发放历史。",
      "prerequisites": [
        "程序项目所有签核人已 Approved，Node 状态为 `Offload`"
      ],
      "steps": [
        "提交发放工厂：在项目【程序发放】标签页点击【New】按钮，选择目标测试工厂并填写发放说明，点击【提交发放】。",
        "工厂下载程序：目标测试厂相关人员会收到邮件通知链接，点击链接进入工厂接收界面，点击【查看】核对详情并下载测试程序包。",
        "工厂反馈验收：工厂完成上机核对后，点击【验收通知】按钮将验收结果（Accept / Reject）反馈回设计公司，内部确认后结案。",
        "查阅历史与记录：① 在【发放历史】页可追溯首次发放及历次升级记录；② 在【程序管理 → 程序项目 → 程序文档】可检索全部项目受控文档；③ 在【程序管理 → 项目记录 → 检查记录 / 签核记录】可查询所有 Checklist 记录及待通知/已通知签核明细。"
      ],
      "notes": [
        "若工厂验收反馈 Rejected 或内部结案确认拒绝，系统将回退至发放工厂节点处置并重新发放。"
      ],
      "images": [
        {
          "src": "assets/pages/prog/p24.webp",
          "caption": "点击 New 提交发放程序至对应工厂 (P24)"
        },
        {
          "src": "assets/pages/prog/p25.webp",
          "caption": "工厂端查看下载程序并点击验收通知 (P25)"
        },
        {
          "src": "assets/pages/prog/p27.webp",
          "caption": "程序文档、检查记录与签核记录查询 (P27)"
        }
      ],
      "related": [
        "prog-flow-overview",
        "prog-review-signoff"
      ]
    },
    {
      "id": "prod-factory-setup",
      "category": "生产与良率报告",
      "system": "TMS 系统",
      "manual": "生产管理操作手册 Rev1.0",
      "title": "创建测试工厂档案、联系人与自动邮件规则",
      "menuPath": "工厂管理 → 工厂信息",
      "keywords": [
        "工厂信息",
        "新建厂商",
        "CP-Site",
        "FT-Site",
        "抄送邮箱",
        "自动邮件",
        "工厂联系人",
        "Test Lot",
        "Work Order"
      ],
      "intents": [
        "怎么在TMS里新增CP或FT测试工厂",
        "怎么配置工厂的自动抄送邮件和联系人"
      ],
      "summary": "生产管理与数据上传的前置基础配置，创建的工厂供数据上传、良率报告、程序发放、数据卡控及异常立案统一调用。",
      "prerequisites": [
        "具备工厂管理模块权限"
      ],
      "steps": [
        "进入菜单【工厂管理 → 工厂信息】。",
        "新建工厂：点击【新建厂商】，填写工厂代码、工厂简称、工厂全称，选择工厂类型（`CP-Site` 或 `FT-Site`），填写工厂及内部抄送邮箱，选择数据筛选主键（`Test Lot` / `Work Order` / `Lot No`），点击保存。",
        "修改信息：在列表点击【设置】进入设置页，点击【修改】更新基础资料后保存。",
        "维护工厂联系人：在设置页的联系人列表点击【新建】，录入姓名、邮箱、职务、电话并保存。",
        "配置自动邮件：在设置页新建自动邮件规则，填写发送与抄送邮箱，勾选在【程序管理】或【异常管理】中启用自动邮件通知。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/prod/p4.webp",
          "caption": "生产管理全流程图（工厂信息 → 上传报告/数据 → 完整性分析与处置）(P4)"
        },
        {
          "src": "assets/pages/prod/p5.webp",
          "caption": "新建厂商与设置参数 (P5)"
        },
        {
          "src": "assets/pages/prod/p6.webp",
          "caption": "维护工厂联系人与自动邮件 (P6)"
        }
      ],
      "related": [
        "prod-data-report-upload",
        "qual-product-syl-sbl"
      ]
    },
    {
      "id": "prod-data-report-upload",
      "category": "生产与良率报告",
      "system": "TMS 系统",
      "manual": "生产管理操作手册 Rev1.0",
      "title": "量产测试数据与良率报告上传（内部上传 / 工厂端上传）",
      "menuPath": "数据中心 → 量产数据 → CP/FT数据；生产管理 → 报告上传管理 → 中测/成测报告（或 工厂管理 → 报告上传）",
      "keywords": [
        "良率报告上传",
        "中测报告",
        "成测报告",
        "CP报告",
        "FT报告",
        "TemplateError",
        "Processed",
        "工厂上传",
        "量产数据上传"
      ],
      "intents": [
        "怎么上传CP中测或FT成测良率报告",
        "上传良率报告显示TemplateError解析失败怎么办",
        "工厂账号怎么上传良率报告"
      ],
      "summary": "分别上传原始量产测试数据与标准化模板良率报告（支持内部人员上传、工厂专属账号上传及自动上传），用于良率统计与完整性校验。",
      "prerequisites": [
        "已创建对应【工厂信息】，且已与系统对齐良率报告 Excel 模板格式"
      ],
      "steps": [
        "上传量产测试原始数据：进入【数据中心 → 量产数据 → CP 数据（或 FT 数据）】，点击 `Upload`，选择对应测试工厂并上传测试数据文件。",
        "内部人员手动上传良率报告：进入【生产管理 → 报告上传管理 → 中测报告（或成测报告）】，点击【CP 报告上传】，选择上传工厂并选择符合模板格式的良率报告文件。",
        "工厂账号手动上传良率报告：使用工厂账号登录（用户名与工厂名称一致，厂商名称将自动带出），进入【工厂管理 → 报告上传 → CP-良率报告（或 FT-良率报告）】，点击【上传】导入报告。",
        "核对解析状态：在 `Pending` 列表检查状态——`Processed` 代表解析成功，`TemplateError` 代表模板格式不匹配解析失败；同时核对条数统计（记录总数 / 成功输入 / 修改更新 / 已有重复 / 超限无效）。",
        "点击【查看】或前往【生产管理 → 测试报告 → 中测/成测良率】审阅已入库数据。"
      ],
      "notes": [
        "若出现 `TemplateError`，请检查上传的 Excel 表头字段是否与该工厂预设的良率报告模板完全一致。"
      ],
      "images": [
        {
          "src": "assets/pages/prod/p7.webp",
          "caption": "量产数据上传与内部报告上传入口 (P7)"
        },
        {
          "src": "assets/pages/prod/p8.webp",
          "caption": "报告解析状态（Processed / TemplateError）与工厂端上传 (P8)"
        }
      ],
      "related": [
        "prod-factory-setup",
        "prod-integrity"
      ]
    },
    {
      "id": "prod-integrity",
      "category": "生产与良率报告",
      "system": "TMS 系统",
      "manual": "生产管理操作手册 Rev1.0",
      "title": "测试良率报告数据完整性分析（Data Integrity 校验）",
      "menuPath": "生产管理 → 测试报告 → 中测良率 / 成测良率 → View → Data Integrity",
      "keywords": [
        "完整性分析",
        "Data Integrity",
        "Normal",
        "Nodata",
        "Alarm-Total",
        "Alarm-Pass",
        "数量差异"
      ],
      "intents": [
        "怎么做良率报告的数据完整性分析",
        "完整性分析显示Nodata或Alarm-Total、Alarm-Pass是什么意思"
      ],
      "summary": "自动比对良率报告填报数量与实际测试数据文件（Datalog）抓取数量是否一致，防止漏传数据或账实不符。",
      "prerequisites": [
        "对应批次的良率报告与原始测试数据均已上传至系统"
      ],
      "steps": [
        "进入菜单【生产管理 → 测试报告 → 中测良率（或成测良率）】。",
        "在批次列表中找到目标批次，点击操作栏【View】按钮进入批次综合视图（可同屏查看客户、型号、扩散批号、测试良率及 SYL&SBL / TPL / SPC 结果）。",
        "点击【Data Integrity】按钮执行数据完整性比对分析。",
        "根据完整性结果标志位进行判读处置：\n  • `Normal`：账实一致，数据完整正常；\n  • `Nodata`：系统未找到对应原始测试数据或数据解析异常，需核查 Datalog 是否漏传或命名不规范；\n  • `Alarm-Total` 或 `Alarm-Pass`：良率报告中的总颗数或良品数与实际测试数据抓取数量差异较大，需联系工厂核实复测合并或漏传情况。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/prod/p9.webp",
          "caption": "进入中测良率报告详情页 (P9)"
        },
        {
          "src": "assets/pages/prod/p10.webp",
          "caption": "点击 Data Integrity 查看完整性标志位 (P10)"
        }
      ],
      "related": [
        "prod-data-report-upload",
        "prod-report-dispose"
      ]
    },
    {
      "id": "prod-report-dispose",
      "category": "生产与良率报告",
      "system": "TMS 系统",
      "manual": "生产管理操作手册 Rev1.0",
      "title": "良率报告 SBL / TPL / SPL 异常单笔与多批次批量处置（Dispose / MultiDispose）",
      "menuPath": "生产管理 → 测试报告 → 异常处理",
      "keywords": [
        "异常处理",
        "良率报告处置",
        "Dispose",
        "MultiDispose",
        "批量处置",
        "Closed",
        "SBL异常",
        "TPL异常",
        "SPL异常"
      ],
      "intents": [
        "良率报告触发SBL或TPL、SPL卡控异常后在哪里处置",
        "怎么批量处置多个批次的良率异常"
      ],
      "summary": "集中处置良率报告在 SBL（良率/Bin）、TPL（程序防错）、SPL（参数管控）分析中触发卡控拦截的异常批次。",
      "prerequisites": [
        "良率报告已完成 SBL / TPL / SPL 分析且存在超标项"
      ],
      "steps": [
        "进入菜单【生产管理 → 测试报告 → 异常处理】，列表自动汇总所有触发 SBL、TPL 或 SPL 卡控异常的良率报告。",
        "单笔处置：点击目标批次行的【Dispose】按钮进入处置页，可单独选择某类异常（SBL / TPL / SPL），也可选择 `ALL` 对三类异常一次性合并处置。",
        "多批次批量处置：点击页面上方【MultiDispose】按钮，输入 `Factory`（工厂）或 `Lotno`（批号）及异常类型筛选出同源异常批次，进行统一批量处置。",
        "填写处置意见并将 `Dispose` 状态选为 `Closed` 提交保存。"
      ],
      "notes": [
        "重要提醒：当 `Dispose` 字段选择 `Closed` 提交后，该条异常记录即永久关闭锁死，无法再次编辑或二次处理，请确认核实无误后再选 Closed。"
      ],
      "images": [
        {
          "src": "assets/pages/prod/p10.webp",
          "caption": "异常良率报告列表与 Dispose 入口 (P10)"
        },
        {
          "src": "assets/pages/prod/p11.webp",
          "caption": "MultiDispose 多批次筛选与批量处置 (P11)"
        }
      ],
      "related": [
        "qual-product-syl-sbl",
        "qual-tpl",
        "qual-spl"
      ]
    },
    {
      "id": "qual-product-syl-sbl",
      "category": "品质与数据卡控",
      "system": "TMS 系统",
      "manual": "品质管理操作手册 Rev1.0",
      "title": "配置 SYL & SBL 良率与 Bin 失效率卡控规则",
      "menuPath": "品质管理 → 数据卡控 → 产品列表（Manage → ManualLimit） / SYL&SBL",
      "keywords": [
        "SYL",
        "SBL",
        "良率卡控",
        "Bin卡控",
        "失效率",
        "ManualLimit",
        "COMBIN",
        "sbin",
        "NewProduct",
        "数据卡控"
      ],
      "intents": [
        "怎么配置SYL和SBL良率卡控",
        "COMBIN组合Bin卡控怎么填多个sbin",
        "怎么启用或禁用已经生效的SBL规范"
      ],
      "summary": "设定产品的总良率下限（SYL）及单一/组合失效 Bin 上限（SBL），激活后系统对上传的良率报告自动定时执行卡控拦截。",
      "prerequisites": [
        "已完成客户、工厂、产品型号与测试机信息建档"
      ],
      "steps": [
        "添加管控产品：进入【品质管理 → 数据卡控 → 产品列表】，点击 `NewProduct` 新建需卡控的产品；建好后点击该产品的 `Manage` 按钮（可查看正在生效的 `Active List` 与待生效的 `Pending List`）。",
        "新建卡控规则：在产品 Manage 页面（或【SYL&SBL → 待处理】页面）点击 `ManualLimit`（新建规范）按钮。",
        "配置基础信息与良品 Bin：选择客户、工厂、测试机、测试温度、测试阶段，并在 `设置良品Bin` 处勾选良品 Bin（如勾选 `1` 代表 Bin1 为良品）。",
        "配置 COMBIN 卡控指标：\n  • 良品良率下限：例如 Bin1 为良品，`COMBIN1` 设为 `90%`，则实际良率 > 90% 判定合格，< 90% 触发异常；\n  • 组合失效 Bin 上限：在 `Comb Bin Table` 填写要合并卡控的 Soft Bin 编号，多个 Bin 用**英文逗号**隔开（例如想用 COMBIN5 卡 sbin5 与 sbin6 之和，直接填写 `5,6`），设定指标如 `0.5%`，则实际失效率之和 > 0.5% 触发异常。",
        "设定时间范围与提醒：切换到 `Setting` 标签页，设定卡控良率报告的时间范围、卡控范围及「下次更新时间」（到期系统自动提醒），点击【保存】。",
        "生成报告并激活生效：保存后可点击【生成报告】在 Setting 页预览 SBL 报告，确认无误后点击【有效】使该条 SBL 规范转为 `Active` 正式生效（系统定时执行卡控并在良率报告展示结果）。",
        "停用规范：如需停用，进入【有效】列表点击查看该规范，点击【禁用】即可将 `Active` 状态转为 `Inactive`。"
      ],
      "notes": [
        "`Comb Bin Table` 多 Bin 组合格式：仅填数字并用英文逗号 `,` 分隔（如 `5,6`），切勿输入中文逗号或前缀字母。"
      ],
      "images": [
        {
          "src": "assets/pages/qual/p4.webp",
          "caption": "管控产品列表与 Active/Pending SBL 视图 (P4)"
        },
        {
          "src": "assets/pages/qual/p5.webp",
          "caption": "ManualLimit 新建规则与 COMBIN 填写格式 (P5)"
        },
        {
          "src": "assets/pages/qual/p6.webp",
          "caption": "生成 SBL 报告并点击【有效】激活规范 (P6)"
        }
      ],
      "related": [
        "qual-tpl",
        "qual-spl",
        "prod-report-dispose"
      ]
    },
    {
      "id": "qual-tpl",
      "category": "品质与数据卡控",
      "system": "TMS 系统",
      "manual": "品质管理操作手册 Rev1.0",
      "title": "配置 TPL 测试程序防错检测规则（校验参数名、Limit 与参数数量）",
      "menuPath": "数据中心 → 工程数据 → TPL 数据；品质管理 → 数据卡控 → TPL",
      "keywords": [
        "TPL",
        "程序防错",
        "参数Limit校验",
        "TPLDATA",
        "参数数量",
        "Disable"
      ],
      "intents": [
        "TPL防错检测怎么上传和配置",
        "怎么验证产线测试数据的程序参数和Limit有没有被乱改"
      ],
      "summary": "通过上传黄金标准测试程序数据（TPLDATA），自动校验量产测试数据的测试参数名、参数上下限（Limit）与参数总数量是否合规。",
      "prerequisites": [
        "已准备好标准测试数据文件（TPL Data）及对应工厂档案"
      ],
      "steps": [
        "上传标准 TPL 数据：进入【数据中心 → 工程数据 → TPL 数据】，点击 `Upload` 按钮，选择对应测试工厂并上传标准 TPL Data 文件。",
        "自动解析生效：系统自动解析文件名及内部 `Lot ID`、`Factory`、`Tester`、`T.Items`（参数数量）、`Yield`、`Program` 等基准信息；进入【品质管理 → 数据卡控 → TPL】即可看到该条记录，默认状态即为 `Actived`（已生效）。",
        "查看、修改或停用：点击该条 TPL 的 `View` 按钮可核对参数明细、重新加载数据或修改信息；点击 `Disable` 可将其停用（状态变为 `Inactive`）。",
        "良率报告比对验证：在【良率报告】模块点击某批次 `View` 进入详情，切换到 `TPL Info` 标签页即可查看标准 TPLDATA 与该批实测数据的差异对比，也可点击【TPL 分析】按钮手动触发重算。"
      ],
      "notes": [
        "TPL 不仅用于防错卡控，也是后续配置【SPL 参数管控】与【晶圆 MAP 分析建档】时选取测试程序与参数列表的数据源！"
      ],
      "images": [
        {
          "src": "assets/pages/qual/p8.webp",
          "caption": "上传 TPL 数据与自动解析为 Actived (P8)"
        },
        {
          "src": "assets/pages/qual/p9.webp",
          "caption": "TPL Rule 禁用与良率报告 TPL Info 比对 (P9)"
        }
      ],
      "related": [
        "qual-spl",
        "stat-map-setup",
        "prod-report-dispose"
      ]
    },
    {
      "id": "qual-spl",
      "category": "品质与数据卡控",
      "system": "TMS 系统",
      "manual": "品质管理操作手册 Rev1.0",
      "title": "配置 SPL 测试参数统计卡控规则（AVG / Stdev / CPK / SiteAVG）",
      "menuPath": "品质管理 → 数据卡控 → SPL（SPL Config → Manage → Create SPLGroup）",
      "keywords": [
        "SPL",
        "SPC",
        "参数卡控",
        "CPK卡控",
        "均值卡控",
        "标准差卡控",
        "SiteAVG",
        "CreateSpec",
        "ImportItems"
      ],
      "intents": [
        "怎么配置SPL参数统计卡控和CPK上限下限",
        "如何让系统自动抓取历史数据计算SPL参数Limit"
      ],
      "summary": "针对产品关键测试参数建立均值（AVG）、标准差（Stdev）、制程能力指数（CPK）及站点均值差（SiteAVG）统计卡控规范。",
      "prerequisites": [
        "对应工厂已上传过【TPL 数据】以及用于建档的历史量产测试数据与良率报告"
      ],
      "steps": [
        "新建管控产品 SPL：进入【品质管理 → 数据卡控 → SPL】，选择产品名称、晶圆型号及测试工厂，按需填写 Remark，点击 `Submit` 保存。",
        "进入规则制定：在 `SPL Config` 页面找到刚建的产品，点击 `Manage` 进入 `All SPL Rule` 页面，点击 `Create SPLGroup`。",
        "设定统计过滤与卡控指标：\n  • `Filter` 选 `AllData`、`RobustData` 或 `sigma`（Sigma 可选 `3` 或 `4`）；`Mode` 选 `TestLot` 或 `DateCode`；选定历史样本起止日期或 `Date Range` 天数；\n  • 填写 `StdevULimit / StdevLLimit`（标准差上下限）、`SiteAVGLLimit`（测试站点与均值差值限）、`CPKULimit / CPKLLimit`（CPK 上下限）、`AVGULimit / AVGLLimit`（均值上下限）。",
        "自动抓取计算并绑定 TPL：点击 `CreateSpec` 按钮由系统抓取样本数据自动计算参数 Limit；在下方 `TPL List` 勾选该工厂对应的一条 `TPLDATA`（右侧 `Detail Information` 会生成程序参数参考值），点击 `Submit` 提交。",
        "导入参数项：在保存后的详情页点击 `ImportItems` 刷新，确认 `All TPL Item` 页已生成全部测试参数及对应 Limit。",
        "激活生效：返回 `All SPL Rule` 页面，点击该规则的 `Active` 按钮使其正式生效（生效后可在 `Actived SPL Rule` 查看或点 `Disable` 停用）。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/qual/p12.webp",
          "caption": "SPL Config 进入 Manage 创建 SPLGroup (P12)"
        },
        {
          "src": "assets/pages/qual/p13.webp",
          "caption": "设置 Sigma/CPK/AVG 卡控参数并点击 CreateSpec (P13)"
        },
        {
          "src": "assets/pages/qual/p14.webp",
          "caption": "点击 ImportItems 生成全部参数 Limit (P14)"
        },
        {
          "src": "assets/pages/qual/p15.webp",
          "caption": "在 All SPL Rule 点击 Active 激活规则 (P15)"
        }
      ],
      "related": [
        "qual-tpl",
        "qual-spl-judge"
      ]
    },
    {
      "id": "qual-spl-judge",
      "category": "品质与数据卡控",
      "system": "TMS 系统",
      "manual": "品质管理操作手册 Rev1.0",
      "title": "执行良率报告 SPL 参数分析与状态码排查（NoDATA / NoSPLSpec / Item Miss! / Nospec）",
      "menuPath": "生产管理 → 测试报告 → 良率报告 → View → SPL Info → SPL 分析",
      "keywords": [
        "SPL分析",
        "NoDATA",
        "NoSPLSpec",
        "Item Miss",
        "Nospec",
        "AVG提醒",
        "CPK提醒",
        "Std提醒",
        "SiteAVG"
      ],
      "intents": [
        "SPL分析报NoDATA或NoSPLSpec是什么原因",
        "SPL提示Item Miss!或者Nospec怎么解决"
      ],
      "summary": "在良率报告中触发或查看 SPL 参数统计分析判定结果，快速定位数据未合并、未建档、缺测试项或参数漂移超标原因。",
      "prerequisites": [
        "已上传批次良率报告与测试数据"
      ],
      "steps": [
        "在【良率报告】列表点击目标批次的 `View` 按钮，切换到 `SPL Info` 页面查看规范与实测对比，可点击【SPL 分析】按钮手动触发判定。",
        "根据系统返回的状态码对号排查：\n  • `PASS`：全部受控参数均符合 SPL 设定的统计卡控范围；\n  • `AVG / CPK / Std / SiteAVG 提醒`：对应参数的均值、CPK、标准差或站点均值差超出设定阈值（系统自动高亮标注）；\n  • `NoDATA`：该批次量产测试数据**尚未执行数据合并**，需先完成量产数据合并后再分析；\n  • `NoSPLSpec`：量产测试数据已合并，但该产品尚未完成 SPC/SPL 规范建档或未激活；\n  • `Item Miss!`：SPL 规则中设定要卡控的某个参数，在当前上传的原始测试数据中缺失（需核查测试程序版本）；\n  • `Nospec`：该产品既没有上传对应的 `TPLDATA`，也没有建立对应的 `SPL` 规则。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/qual/p16.webp",
          "caption": "良率报告 SPL Info 手动分析与提醒说明 (P16)"
        },
        {
          "src": "assets/pages/qual/p17.webp",
          "caption": "SPL 分析状态码与参数对比视图 (P17)"
        }
      ],
      "related": [
        "qual-spl",
        "prod-report-dispose"
      ]
    },
    {
      "id": "hw-config-warehouse",
      "category": "硬件与设备管理",
      "system": "TMS 系统",
      "manual": "硬件设备操作手册 Rev2.0",
      "title": "配置硬件操作类型与硬件库位",
      "menuPath": "硬件设备 → 硬件管理 → 配置管理 → 操作类型 / 硬件库位",
      "keywords": [
        "硬件库位",
        "操作类型",
        "领用",
        "报废",
        "维修",
        "出入库配置"
      ],
      "intents": [
        "怎么新增硬件存放库位",
        "硬件出入库、领用、维修的操作类型在哪里配置"
      ],
      "summary": "维护治具硬件的仓库库位编号以及出入库流转动作字典（如入库、出库、领用、维修、报废）。",
      "prerequisites": [
        "具备硬件管理配置权限"
      ],
      "steps": [
        "配置操作类型：进入【硬件设备 → 硬件管理 → 配置管理 → 操作类型】，点击新建创建所需的硬件流转操作类型（如维修、入库、出库、报废、领用等）。",
        "配置硬件库位：进入【硬件设备 → 硬件管理 → 配置管理 → 硬件库位】，创建物理库位编码及描述，供硬件收料入库与盘点时绑定位置。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/hw/p20.webp",
          "caption": "配置硬件操作类型与硬件库位 (P20)"
        }
      ],
      "related": [
        "hw-lifecycle"
      ]
    },
    {
      "id": "hw-lifecycle",
      "category": "硬件与设备管理",
      "system": "TMS 系统",
      "manual": "硬件设备操作手册 Rev2.0",
      "title": "Socket / 测试板 / 探针卡 / PCB 建档、请购下单、收料与审核入库全流程",
      "menuPath": "硬件设备 → 硬件管理 → 硬件信息（Socket / 测试板 / 探针卡 / PCB） / 硬件库存 / 硬件请购单",
      "keywords": [
        "Socket",
        "测试板",
        "Loadboard",
        "探针卡",
        "Probe Card",
        "PCB",
        "硬件请购单",
        "新增订单",
        "收料",
        "提交审核",
        "入库",
        "领用",
        "报废",
        "硬件库存"
      ],
      "intents": [
        "怎么新建Socket、探针卡、测试板或PCB并请购入库",
        "为什么硬件点完收料后还没有正式入库",
        "怎么登记治具领用、维修、报废或导出硬件库存"
      ],
      "summary": "四类核心测试治具（Socket、测试板、探针卡、PCB）统一遵循「建基础档案 → 新增请购订单 → 到货收料 → 提交审核入库 → 领用/维修/报废流转」标准闭环。",
      "prerequisites": [
        "已完成【供应商】、【硬件库位】、【操作类型】及【硬件库存审核流程】配置"
      ],
      "steps": [
        "第一步（创建硬件基础档案）：进入【硬件管理 → 硬件信息】，选择对应类别（`Socket` / `测试板` / `探针卡` / `PCB`），点击【创建】填写规格参数并保存。",
        "第二步（新增请购订单）：在硬件列表点击目标硬件的【管理】按钮进入详情页（如需修改规格可点【编辑】），点击【新增订单】填写请购数量、供应商等信息并保存（可在【硬件请购单 HW order list】全局跟踪）。",
        "第三步（到货收料）：硬件到货后，在该硬件【管理】页下方的订单信息列表中点击【收料】按钮，填写实收编号/序列号、库位等信息后点击【收料】完成点收。",
        "第四步（提交审核入库【关键】）：收料完成后的硬件会出现在该硬件的【库存】子页面，此时**必须点击【提交审核】按钮**，待审批人审核通过后方可正式生效入库！",
        "第五步（日常流转与台账导出）：在【库存】页点击【编辑】可调整序列号/供应商/库位；点击【操作】可选择「领用、出库、入库、维修、报废」并指定操作人记录流转；进入【硬件管理 → 硬件库存（HW inventory）】可全局检索并点击【导出】下载完整库存 Excel 台账。"
      ],
      "notes": [
        "极易遗漏点：收料后记录仅处于待审状态，务必进入库存页点击【提交审核】走完审核流程才算正式入库！"
      ],
      "images": [
        {
          "src": "assets/pages/hw/p5.webp",
          "caption": "硬件信息四大分类与 Socket 创建 (P5)"
        },
        {
          "src": "assets/pages/hw/p6.webp",
          "caption": "进入硬件管理页点击新增订单 (P6)"
        },
        {
          "src": "assets/pages/hw/p8.webp",
          "caption": "订单收料、库存提交审核与维修/领用/报废操作 (P8)"
        },
        {
          "src": "assets/pages/hw/p19.webp",
          "caption": "全局硬件库存导出与硬件请购单查询 (P19)"
        }
      ],
      "related": [
        "hw-config-warehouse",
        "audit-flow-setup",
        "base-supplier"
      ]
    },
    {
      "id": "hw-component",
      "category": "硬件与设备管理",
      "system": "TMS 系统",
      "manual": "硬件设备操作手册 Rev2.0",
      "title": "电子元件（器件）分类建档与出入库（Stock in / Stock out）",
      "menuPath": "硬件设备 → 元件管理 → 元件类型 / 元件信息 / 元件库存",
      "keywords": [
        "元件管理",
        "器件",
        "继电器",
        "电容",
        "电阻",
        "元件库存",
        "Stock in",
        "Stock out"
      ],
      "intents": [
        "测试板上的电子元器件备件怎么建档和出入库"
      ],
      "summary": "管理测试板维修与制作所需的电子元器件种类、规格档案及备件出入库数量。",
      "prerequisites": [
        "具备硬件设备模块权限"
      ],
      "steps": [
        "创建器件种类：进入【元件管理 → 元件类型】，新建器件大类（如继电器、阻容、接插件等）。",
        "创建器件规格：进入【元件管理 → 元件信息】，选择元件类型并新建具体器件型号名称。",
        "执行备件出入库：进入【元件管理 → 元件库存】，点击 `Stock in`（入库）或 `Stock out`（出库）登记备件数量增减。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/hw/p21.webp",
          "caption": "元件库存 Stock in / Stock out 与元件建档 (P21)"
        }
      ],
      "related": [
        "hw-lifecycle"
      ]
    },
    {
      "id": "hw-equip-supplier",
      "category": "硬件与设备管理",
      "system": "TMS 系统",
      "manual": "硬件设备操作手册 Rev2.0",
      "title": "维护设备供应商（测试机 / 资源板卡 / Handler 供应商）",
      "menuPath": "硬件设备 → 设备管理 → 设备供应商 → 测试机供应商 / 资源板供应商 / Handler 供应商",
      "keywords": [
        "设备供应商",
        "测试机供应商",
        "资源板供应商",
        "板卡供应商",
        "Handler供应商",
        "分选机供应商"
      ],
      "intents": [
        "怎么添加测试机、板卡或Handler的设备供应商"
      ],
      "summary": "分类维护 ATE 测试机、资源板卡及 Handler 分选机的供应商名录、联系人及收发货地址。",
      "prerequisites": [
        "具备设备管理权限"
      ],
      "steps": [
        "进入【硬件设备 → 设备管理 → 设备供应商】，根据设备类别选择【测试机供应商】、【资源板供应商】或【Handler 供应商】子菜单。",
        "点击【新建】填写供应商基本信息并保存。",
        "在列表点击【管理】按钮进入详情页，即可编辑资料并添加该设备供应商的联系人与发货地址。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/hw/p29.webp",
          "caption": "新建测试机供应商 (P29)"
        },
        {
          "src": "assets/pages/hw/p30.webp",
          "caption": "管理设备供应商联系人与发货地址 (P30)"
        }
      ],
      "related": [
        "hw-tester-board-handler"
      ]
    },
    {
      "id": "hw-tester-board-handler",
      "category": "硬件与设备管理",
      "system": "TMS 系统",
      "manual": "硬件设备操作手册 Rev2.0",
      "title": "测试机（Tester）、资源板卡与 Handler 建档、板卡配置表绑定及维保校验管理",
      "menuPath": "硬件设备 → 设备管理 → Handler 管理 / 测试机管理 / 资源版管理",
      "keywords": [
        "测试机管理",
        "Tester",
        "资源板",
        "板卡库存",
        "Handler",
        "分选机",
        "配置表",
        "待修机台",
        "待校验机台",
        "设备校验"
      ],
      "intents": [
        "怎么登记测试机并绑定测试机内部的资源板卡配置表",
        "怎么记录测试机或板卡的维修、校验和出入库"
      ],
      "summary": "管理 ATE 测试机、内部资源板卡与 Handler 分选机台账，支持为每台测试机组装板卡配置表，并跟踪待修与定期校验状态。",
      "prerequisites": [
        "已维护对应的【设备供应商】"
      ],
      "steps": [
        "第一步（先建三类设备类型）：分别在【Handler 管理 → Handler 类型】、【资源版管理 → 板卡类型】、【测试机管理 → 测试机类型】点击【新建】建立型号分类。",
        "第二步（建立资源板卡库存）：进入【资源版管理 → 板卡库存】点击新建录入各块资源板卡（必须先建好板卡，后续测试机配置表才能选到）；支持在列表点【管理】修改或点【操作】执行板卡出库、维修、入库。",
        "第三步（建立 Handler 库存）：进入【Handler 管理 → Handler 库存】点击【新建】登记分选机台账。",
        "第四步（建立测试机并绑定板卡配置表）：进入【测试机管理 → 测试机库存】新建测试机；在测试机列表点击【管理】进入详情页，创建【配置表】并勾选绑定已入库的各槽位资源板卡。",
        "第五步（机台维保与定期校验）：在【测试机库存】列表点击【操作】，对机台执行「出库、维修、校验、入库」动作；通过顶部子标签页可一键切换查看【测试机列表 / 待修机台 / 待校验机台 / 校验历史记录 / 历史记录】。"
      ],
      "notes": [
        "先后依赖：必须先在【板卡类型 → 板卡库存】建好具体资源板卡，才能在测试机的【配置表】中下拉关联该板卡。"
      ],
      "images": [
        {
          "src": "assets/pages/hw/p23.webp",
          "caption": "测试机库存子标签页（待修/待校验/校验历史）(P23)"
        },
        {
          "src": "assets/pages/hw/p24.webp",
          "caption": "进入测试机管理创建板卡配置表 (P24)"
        },
        {
          "src": "assets/pages/hw/p25.webp",
          "caption": "关联资源板卡与执行机台维修/校验操作 (P25)"
        },
        {
          "src": "assets/pages/hw/p28.webp",
          "caption": "资源板卡列表管理与出入库维修 (P28)"
        }
      ],
      "related": [
        "hw-equip-supplier",
        "hw-lifecycle"
      ]
    },
    {
      "id": "audit-flow-setup",
      "category": "系统与审核流程",
      "system": "TMS 系统",
      "manual": "审核流程操作手册 Rev1.0",
      "title": "创建与修改系统审核流程（One / Notice / Or / Parallel 四种节点模式详解）",
      "menuPath": "系统管理 → 审核管理 → 审核流程 / 审核需求 / 审核记录",
      "keywords": [
        "审核流程",
        "审批流",
        "审核节点",
        "One",
        "Notice",
        "Or",
        "Parallel",
        "串行审批",
        "并行审批",
        "抄送通知",
        "修改审批人",
        "审核记录"
      ],
      "intents": [
        "怎么配置硬件入库或SYL/SBL的审核流程",
        "审核节点类型One、Notice、Or、Parallel有什么区别",
        "员工离职或调岗怎么修改审核流程里的审批人"
      ],
      "summary": "配置 TMS 各业务模块（硬件库存、硬件管理、测试规范、异常处理、APQP、SYL&SBL、事项管理、技术仓库、项目文件）的多级审批流与节点签核方式。",
      "prerequisites": [
        "参与审批的人员已在【人员信息】完成建档"
      ],
      "steps": [
        "新建审核流程主单：进入【系统管理 → 审核管理 → 审核流程】，点击【新增】按钮，填写事件名称、流程名称，选择绑定的【功能模块】（如硬件库存、SYL&SBL、异常处理等），设定是否需要「部门签核」或「上级签核」，并选择重要度与优先度（`High` / `Normal` / `Low`）后保存。",
        "添加审核节点并设定签核模式：在审核流程详情页点击【新增】创建审核节点，选择审核人员并指定**审核类型**：\n  • `One`（逐级串行审批）：审核人员必须严格按照级数先后依次审批；\n  • `Notice`（仅通知免审）：该人员仅接收知会通知，无需执行审核动作；\n  • `Or`（或签）：节点内任意其中一人审核通过即可；\n  • `Parallel`（并行组签）：并行审核，同一组内任意一人审核通过即可。",
        "修改审批节点人员：在【审核流程】列表搜索事件名称或流程名称，点击对应流程的【查看】按钮，在「审核节点」子页面点击【编辑】即可更换审核人员或签核方式。",
        "追溯审批进度：前往【系统管理 → 审核管理 → 审核需求】可查看当前发起的待审需求单；前往【审核记录】可查询历史审批轨迹。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/audit/p4.webp",
          "caption": "新增审核流程及适用模块范围 (P4)"
        },
        {
          "src": "assets/pages/audit/p5.webp",
          "caption": "新增审核节点与 One/Notice/Or/Parallel 四类模式 (P5)"
        },
        {
          "src": "assets/pages/audit/p6.webp",
          "caption": "编辑更换审核节点人员与查看审核需求 (P6)"
        }
      ],
      "related": [
        "hw-lifecycle",
        "qual-product-syl-sbl",
        "base-org-staff"
      ]
    },
    {
      "id": "stat-analysis-report",
      "category": "统计分析与MAP",
      "system": "TMS 系统",
      "manual": "统计分析操作手册 Rev1.0",
      "title": "生成测试参数数据分析报告（直方图 / 散点图 / 箱线图 / Wafer MAP / 合并 MAP）",
      "menuPath": "统计分析 → 数据分析报告（Analysis Report / 我的报告 / 所有报告）",
      "keywords": [
        "数据分析报告",
        "Analysis Report",
        "直方图",
        "histogram",
        "散点图",
        "scatter",
        "箱图",
        "box",
        "百分比图",
        "合并map",
        "mergemap",
        "RobustFactor",
        "MAP旋转"
      ],
      "intents": [
        "怎么在TMS看某个测试参数的直方图、箱线图或Wafer Map",
        "怎么把多个批次同一个测试项的Wafer Map合并成一张图"
      ],
      "summary": "加载 CP/FT 测试数据报表，支持离群值过滤、初复测筛选、MAP 旋转及 6 种可视化图表（Percent / Histogram / Scatter / Box / MAP / MergeMAP）生成与报告归档。",
      "prerequisites": [
        "对应批次测试数据已上传至系统数据中心"
      ],
      "steps": [
        "加载测试数据：进入【统计分析 → 数据分析报告】，选择 `Type`（如 CP/FT），填写 `DeviceName`、`LotNo`、`WaferID` 后点击 `Load Data`。",
        "挑选分析批次：在下方 `Data List` 中勾选目标测试数据，点击 `Add Data` 加入 `Analysis List` 子页面（误选可点 `Remove` 移除）。",
        "配置 Options 分析参数：\n  • `Filter` 去离群值：`ALL`（全部）、`Robust`（填 `RobustFactor` 去离群值）或 `Custom`（填 `MinFilter / MaxFilter`）；\n  • `Retest Data`：可选 `ALL`、`Final`（最终复测结果）或 `Original`（初测原始数据）；\n  • 设置 `LowerLimiter / UpperLimiter` 上下限、`Histogram Bin Value`（直方图柱子根数）、`Rotate`（MAP 旋转 `0 / 90 / 180 / 270` 度）、`Merge Type`（`Average / FailCount / ExcuteCount`）；\n  • `ChartType` 选择图表类型：百分比（`percent`）、直方图（`histogram`）、散点图（`scatter`）、箱线图（`box`）、`MAP` 图或 `合并 map 图（mergemap）`；\n  • 在 `Parameter` 多选需要分析的参数项即可渲染图表。",
        "保存与复用报告：点击【保存】按钮可将当前所选数据与参数配置保存，后续在【我的报告】随时调出（【所有报告】可浏览团队保存的分析记录）。"
      ],
      "notes": [
        "选择 `合并 map 图（mergemap）` 可将已选多个晶圆/批次中同一测试项的 Wafer Map 叠加合并在同一张图中直观定位共性坏区。"
      ],
      "images": [
        {
          "src": "assets/pages/stat/p5.webp",
          "caption": "Load Data 与 Options 详细筛选参数配置 (P5)"
        },
        {
          "src": "assets/pages/stat/p7.webp",
          "caption": "参数直方图（Histogram）展示示例 (P7)"
        },
        {
          "src": "assets/pages/stat/p10.webp",
          "caption": "单参数晶圆 MAP 分布图 (P10)"
        },
        {
          "src": "assets/pages/stat/p11.webp",
          "caption": "多批次合并 MAP 图与保存至我的报告 (P11)"
        }
      ],
      "related": [
        "stat-correlation",
        "stat-param-trend",
        "stat-dpat-gdbn"
      ]
    },
    {
      "id": "stat-correlation",
      "category": "统计分析与MAP",
      "system": "TMS 系统",
      "manual": "统计分析操作手册 Rev1.0",
      "title": "双参数相关性报告（Correlation Report）与多分组拟合对比",
      "menuPath": "统计分析 → Correlation Report",
      "keywords": [
        "相关性报告",
        "Correlation Report",
        "拟合线",
        "ShowFitLine",
        "AddGroup",
        "双参数对比",
        "Bin Map Export"
      ],
      "intents": [
        "怎么分析两个测试参数之间的相关性并画拟合线",
        "怎么把不同批次分多个Group画在同一张相关性图里对比"
      ],
      "summary": "以 X/Y 散点与线性拟合线（FitLine）分析任意两个测试参数间的相关性，支持创建多个数据分组（Group）同图叠加对比。",
      "prerequisites": [
        "已上传待分析批次的测试数据"
      ],
      "steps": [
        "加载候选数据：进入【统计分析 → Correlation Report】，选择起止时间、`TestType`，按需选择 `WaferName` 与 `LotNo`（不填默认加载全部），数据将展示在 `AnalysisList`；如需绘制趋势拟合线请勾选 `ShowFitLine`。",
        "创建分组并添加数据：点击 `AddGroup` 按钮新建分组，在分组内点击 `AddData` 勾选参与该组绘图的批次数据（可多次点击 `AddGroup` 建立多组对比，也可用 `Move to` 在组间转移数据）。",
        "绑定 X/Y 轴参数并绘图：点击 `Parameter` 按钮，分别为横轴 `Option X` 和纵轴 `Option Y` 选定要对比的测试参数，点击左下角 `Loadchart` 生成相关性对比图。",
        "图表交互与导出：利用图表右上角工具栏可保存相机快照、框选放大、拖拽、`autoscale` 自动缩放、`Reset axes` 复位，或点击 `Bin Map Export` 导出数字/字母格式 MAP。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/stat/p12.webp",
          "caption": "Correlation Report 数据筛选与 ShowFitLine (P12)"
        },
        {
          "src": "assets/pages/stat/p13.webp",
          "caption": "AddGroup 添加数据与选择 Option X / Y 参数 (P13)"
        },
        {
          "src": "assets/pages/stat/p14.webp",
          "caption": "生成相关性散点图与多 Group 同图对比 (P14)"
        }
      ],
      "related": [
        "stat-analysis-report",
        "das-corr-calc-comp-stack"
      ]
    },
    {
      "id": "stat-param-trend",
      "category": "统计分析与MAP",
      "system": "TMS 系统",
      "manual": "统计分析操作手册 Rev1.0",
      "title": "查看 CP / FT 测试参数长期趋势图（参数管理 Param Trend）",
      "menuPath": "统计分析 → 参数管理（Param Trend）",
      "keywords": [
        "参数管理",
        "Param Trend",
        "参数趋势图",
        "漂移",
        "Group By",
        "Robust"
      ],
      "intents": [
        "怎么看某个测试参数跨批次或跨日期的变化趋势图"
      ],
      "summary": "按产品型号、扩散批号、程序名及时间跨度追踪单个或多个 CP/FT 测试参数的均值、失效数、测试值箱线分布变化趋势。",
      "prerequisites": [
        "已有对应产品的量产或工程测试数据"
      ],
      "steps": [
        "筛选加载清单：进入【统计分析 → 参数管理】，选择 `Type`（`CP` 或 `FT`），按需填写 `DeviceName`、`Lot No`、`ProgramName`、`StartDate`、`EndDate`，点击 `Load Data` 加载数据清单。",
        "选择参数绘图：在 `Data List` 生成后，于 `Parameter` 下拉框选择目标参数（支持多选），点击 `Load Chart` 渲染参数趋势图。",
        "定制 Options 双轴视图：\n  • `Filter` 选 `All`、`Robust`（填 `RobustFactor` 去离群值）或 `Custom`（填 `MinFilter / MaxFilter`）；`Group By1` 选择 X 轴分组维度（可多选）；设置 `LowerLimiter / UpperLimiter` 并点 `Show Limit` 显示规格线；\n  • 配置 `Y1`（可选 `Excutes` 执行次数 / `Failures` 失效数，图形选折线/柱状/箱线/散点，函数选 `sum / Yield`）与 `Y2`（`Average` 均值支持 `avg/sum/std/min/max`，`Values` 支持箱线图 `merge` 合并分布）。",
        "保存配置：点击【保存】可将所选数据与图表配置归档至【我的报告】。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/stat/p17.webp",
          "caption": "Param Trend 筛选数据与多选参数 Load Chart (P17)"
        },
        {
          "src": "assets/pages/stat/p19.webp",
          "caption": "双 Y 轴图表样式配置与趋势图保存 (P19)"
        }
      ],
      "related": [
        "stat-cp-ft-trend",
        "stat-analysis-report"
      ]
    },
    {
      "id": "stat-cp-ft-trend",
      "category": "统计分析与MAP",
      "system": "TMS 系统",
      "manual": "统计分析操作手册 Rev1.0",
      "title": "查看与导出 CP / FT 良率趋势图（Trend Chart）",
      "menuPath": "统计分析 → Trend Chart（CP Trend Chart / FT Trend Chart）",
      "keywords": [
        "Trend Chart",
        "良率趋势图",
        "CP良率趋势",
        "FT良率趋势",
        "Count Limit",
        "Device Count",
        "OrderBy",
        "Group By",
        "导出晶圆数据"
      ],
      "intents": [
        "怎么看CP或FT测试良率随时间或按工厂、测试机的趋势图",
        "为什么改了Device Count显示数量图表没变化"
      ],
      "summary": "按年/月/周/日、工厂、测试机、程序或批号维度可视化展示 CP 晶圆与 FT 成测良率（Yield）、良品数（Pass）、失效数（FunctionFail）及 HBin 趋势，并支持导出明细表。",
      "prerequisites": [
        "已上传 CP 或 FT 良率报告数据"
      ],
      "steps": [
        "进入【统计分析 → Trend Chart】，切换选择 `CP Trend Chart` 或 `FT Trend Chart`。",
        "设定时间与筛选范围：选择 `Start Date` 与 `End Date` 起止日期，可在 `Device` 筛选特定产品型号，在 `TestLot / LotNo` 筛选特定批号。",
        "设定排序、显示条数与分组：\n  • `OrderBy` 选择 X 轴排序依据（`Qty` 数量、`Yield` 良率、`PartNumber`、`TestLot`、`LotNo` 或 `Year/Month/Week/Day`），`Sort` 选 `Desc` 降序或 `Asc` 升序；\n  • **设置显示片数/批次数**：在 `Device Count` 输入数量（默认 10），**随后必须点击右侧 `Count Limit` 按钮**方可执行生效；\n  • `Group By` 可单选或多选（如 `Factory` 工厂、`Tester` 测试机、`Test Program` 程序、年/月/周/日）进行分组对比。",
        "配置 Y1 / Y2 指标与上下限：设置 `ULIM-Y1 / LLIM-Y1`（良率显示上下限）与 `ULIM-Y2 / LLIM-Y2`（数量显示上下限）；`Y1` 默认看 `yield` 良率（或 `HBin*`），`Y2` 可选 `Pass / Total / FunctionFail` 及图形（柱状/折线/箱线/散点）与颜色。",
        "截图与导出明细：在图表右上角点【相机】图标可保存趋势图快照；切换到下方 `CP/FT Data List` 页面点击 `Export` 可将筛选出的晶圆/批次明细导出为表格（点 `Update` 刷新）。"
      ],
      "notes": [
        "常见操作细节：修改 `Device Count` 数字后，必须点击旁边的绿色 `Count Limit` 按钮确认勾选，图表才会按新数量刷新。"
      ],
      "images": [
        {
          "src": "assets/pages/stat/p20.webp",
          "caption": "Trend Chart 右上角交互工具栏说明 (P20)"
        },
        {
          "src": "assets/pages/stat/p21.webp",
          "caption": "日期、OrderBy、Count Limit 与 Group By 设置 (P21)"
        },
        {
          "src": "assets/pages/stat/p25.webp",
          "caption": "CP Trend Chart 良率与数量双轴趋势图 (P25)"
        },
        {
          "src": "assets/pages/stat/p26.webp",
          "caption": "Data List 点击 Export 导出筛选数据 (P26)"
        }
      ],
      "related": [
        "stat-param-trend",
        "prod-data-report-upload"
      ]
    },
    {
      "id": "stat-gbd-datalog",
      "category": "统计分析与MAP",
      "system": "TMS 系统",
      "manual": "统计分析操作手册 Rev1.0",
      "title": "GBD-Datalog 参数分布、修调（Trim）前后关联对比与导出 PDF",
      "menuPath": "统计分析 → GBD → GBD-Datalog（GBD ENG）",
      "keywords": [
        "GBD",
        "GBD-Datalog",
        "GBD ENG",
        "修调对比",
        "Trim",
        "编辑模式",
        "导出PDF",
        "累计分布图"
      ],
      "intents": [
        "怎么用GBD对比芯片修调前和修调后的参数相关性",
        "GBD怎么临时修改异常测试数据并导出PDF报告"
      ],
      "summary": "上传工程 Datalog 快速检验测试参数分布，支持将修调前（Pre-Trim）与修调后（Post-Trim）参数绑定同屏输出相关性图、直方图与累计分布图，并一键导出 PDF。",
      "prerequisites": [
        "已准备好待分析的测试 Datalog 数据文件"
      ],
      "steps": [
        "上传并进入分析：进入【统计分析 → GBD → GBD-Datalog】，点击 `Upload` 上传测试数据文件；返回列表点击该数据的 `GBD ENG` 按钮进入工程分析页。",
        "核对或临时编辑数据（可选）：点击右上角 `Test Parameters` 查看参数名与规格范围；点击 `Test Details` 查看逐颗实测值——如需剔除或模拟修改个别点，点击下方【编辑模式】修改数值并点【确定修改】生效；也可在 `Filter` 设置 `All Data / Robust Data / Custom` 及上下限。",
        "单参数分布查看：在左侧 `select Show` 列表中直接点击任意参数名称，右侧即加载其分布图。",
        "绑定修调前后双参数关联对比：在 `select Show` 列表中点击目标参数（如修调前 107 号参数）**右侧的空白表格单元格**，在弹出的添加窗口中勾选关联参数（如修调后 117 号参数）后关闭弹窗；再次点击该参数，右侧将同屏展示两参数的**相关性散点图 + 直方分布图 + 累计分布图 + 统计计算表**。",
        "导出 PDF 报告：勾选所需参数名称前的复选框，点击上方【选中导出】按钮，即可将图表报告导出为 PDF 文件。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/stat/p31.webp",
          "caption": "点击 GBD ENG 进入分析及查看 Test Parameters (P31)"
        },
        {
          "src": "assets/pages/stat/p34.webp",
          "caption": "点击参数右侧空白格绑定修调后关联参数 (P34)"
        },
        {
          "src": "assets/pages/stat/p37.webp",
          "caption": "修调前后双参数分布与统计数据同屏对比 (P37)"
        },
        {
          "src": "assets/pages/stat/p38.webp",
          "caption": "相关性图、累计图与勾选参数导出 PDF (P38)"
        }
      ],
      "related": [
        "stat-gbd-temp",
        "das-corr-calc-comp-stack"
      ]
    },
    {
      "id": "stat-gbd-temp",
      "category": "统计分析与MAP",
      "system": "TMS 系统",
      "manual": "统计分析操作手册 Rev1.0",
      "title": "GBD-Temp 多温度环境参数温漂对比与 afterChart 曲线运算",
      "menuPath": "Production Control → Data&Summary → GBD-Datalog → GBD Temp",
      "keywords": [
        "GBD-Temp",
        "GBD Temp",
        "温漂",
        "温度影响",
        "AddTraces",
        "afterChart",
        "drift",
        "offset",
        "ratio",
        "scale",
        "shift"
      ],
      "intents": [
        "怎么用GBD-Temp分析高低温对测试参数的影响和温漂",
        "afterChart里的scale、offset、shift、ratio、drift怎么用"
      ],
      "summary": "监测不同测试温度环境下芯片测试参数的漂移规律，支持多曲线叠加（AddTraces）及曲线间比例、偏移、漂移（afterChart）二次运算。",
      "prerequisites": [
        "已上传不同温度条件下的测试数据文件"
      ],
      "steps": [
        "进入模块：在 `GBD-Datalog` 页面点击 `Upload` 上传测试数据后，点击目标记录的 `GBD Temp` 按钮进入温度分析界面。",
        "添加图表与对比曲线：在 `GBD Chart Options` 中可点击 `AddChart` 新增画布，或点击 `AddTraces` 在同一图表中叠加多条参数曲线；设置 `YChart`（折线/柱状/箱线/散点/百分比）、`ParamX`（通常选 `TestSerial`）、`ParamY`（目标测试参数）、`Groupby`（通常选 `SiteNumber`）及聚合函数 `Funcs`（`avg/min/max/median/stddev/rms/drift/range` 等）。",
        "执行 afterChart 二次曲线运算：点击 `afterChart` 按钮打开 `Operation` 面板，选择 `Calculate` 图例对象与运算规则：\n  • `scale`：参数与固定值 `Offset` 做乘除运算；\n  • `offset`：参数与固定值做加减乘除运算；\n  • `shift`：参数与固定值做加减平移；\n  • `ratio`：两个选定参数之间做四则比例运算；\n  • `drift`：新增一条参数漂移曲线；\n  设定坐标轴 `Axis`、`Sigma` 辅助线及新图例名 `traceName` 后即可直观对比温漂幅度。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/stat/p39.webp",
          "caption": "上传数据并点击 GBD Temp 进入温漂分析 (P39)"
        },
        {
          "src": "assets/pages/stat/p42.webp",
          "caption": "AddTraces 多曲线参数与 SiteNumber 分组配置 (P42)"
        },
        {
          "src": "assets/pages/stat/p43.webp",
          "caption": "afterChart 曲线漂移（drift/ratio/offset）运算设置 (P43)"
        }
      ],
      "related": [
        "stat-gbd-datalog"
      ]
    },
    {
      "id": "stat-map-setup",
      "category": "统计分析与MAP",
      "system": "TMS 系统",
      "manual": "统计分析操作手册 Rev1.0",
      "title": "晶圆 MAP 分析建档规则配置（DOWNGRADE / DPAT / GDBN / STACK）",
      "menuPath": "统计分析 → MAP处理 → MAP分析设置",
      "keywords": [
        "MAP分析设置",
        "DPAT设置",
        "GDBN公式",
        "坏邻",
        "Good die bad neighbor",
        "DOWNGRADE",
        "STACK",
        "GDBNLimit",
        "0.3",
        "0.75"
      ],
      "intents": [
        "做晶圆DPAT和GDBN分析前怎么配置建档规则",
        "GDBN公式一和公式二有什么区别，默认阈值是多少",
        "MAP分析设置里选不到测试程序怎么办"
      ],
      "summary": "执行晶圆 DPAT 与 GDBN 分析的先决条件：基于 TPL 测试程序绑定参数，配置降档过滤（DOWNGRADE）、动态异常剔除（DPAT）、好芯坏邻识别（GDBN）及多片叠加（STACK）判据。",
      "prerequisites": [
        "目标测试程序的 TPL 规范已提前上传至【数据中心 → TPLDATA】"
      ],
      "steps": [
        "新建建档：进入【统计分析 → MAP处理 → MAP分析设置】，点击 `Create` 按钮。",
        "关联 TPL 程序与参数：点击 `Test Program` 选择测试程序（数据源取自已上传的 TPL 页面；若找不到程序，请先去数据中心 `TPLDATA` 上传该程序规范），再点击 `Parameter` 选择需管控的具体测试参数项。",
        "设定良率 Bin 与默认分析类型：设置 `PassBinNo`（默认 Bin1 为良品）与 `DGPassBinNo`（DPAT&GDBN 良品 Bin），勾选默认启用的 `AnalysisType`（`FILTER / DPAT / GDBN / STACK`）。",
        "配置四类核心算法阈值：\n  1. `DOWNGRADE`（降档离群过滤）：设置 `Filter`、`RobustFactor` 离群因子及降档 Bin 号 `DOWNGRADEBinNo`；\n  2. `DPAT`（动态参数异常测试）：设置 `Sigma` 倍数（如 3）与打标 Bin 号 `DPATBinNo`（如 61）；\n  3. `GDBN`（Good Die Bad Neighbor 坏邻剔除）：选择邻域权重公式——**公式一**（5×5 邻域矩阵：内圈 8 颗权重 0.5、外圈 16 颗权重 0.25，默认 `GDBNLimit = 0.3`）或 **公式二**（3×3 邻域矩阵：上下左右权重 1、四角权重 0.25，默认 `GDBNLimit = 0.75`），设定 `GDBNBinNo`，并在 `IgnoreGDBN` 决定是否叠加在 `FILTER` 与 `DPAT` 结果之上（系统默认基于 FILTER+DPAT 叠加分析）；\n  4. `STACK`（整批晶圆同坐标叠加）：设定同位置累计失效阈值 `StackLimit`（如 0.9）与 `STACKBinNo`（如 70）。",
        "点击【保存】：此后所有使用该 TPL 测试程序的晶圆 MAP 数据在进行 DPAT&GDBN 分析时将自动套用此建档规则。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/stat/p47.webp",
          "caption": "关联 TPL 测试程序、参数及配置 DOWNGRADE (P47)"
        },
        {
          "src": "assets/pages/stat/p48.webp",
          "caption": "DPAT、GDBN 公式一(0.3)/公式二(0.75)权重矩阵与 STACK 设置 (P48)"
        }
      ],
      "related": [
        "qual-tpl",
        "stat-dpat-gdbn"
      ]
    },
    {
      "id": "stat-dpat-gdbn",
      "category": "统计分析与MAP",
      "system": "TMS 系统",
      "manual": "统计分析操作手册 Rev1.0",
      "title": "执行晶圆 DPAT & GDBN 坏邻分析并导出 Excel / TXT Wafer Map",
      "menuPath": "统计分析 → MAP处理 → DPAT&GDBN分析",
      "keywords": [
        "DPAT",
        "GDBN",
        "Wafer Map",
        "晶圆图",
        "ErrorMAP",
        "RAWMAP",
        "STACK",
        "MERGE",
        "BinSymbol",
        "ExcelReport",
        "TXTReport",
        "导出MAP"
      ],
      "intents": [
        "怎么做晶圆DPAT和GDBN分析并查看ErrorMap和合并后的Wafer Map",
        "怎么把晶圆Wafer Map导出成Excel或者TXT文本格式",
        "两位数以上的Bin号导出TXT文本Map显示错乱怎么设置"
      ],
      "summary": "加载晶圆 MAP 数据自动执行 RAWMAP / ErrorMAP / FILTER / DPAT / GDBN / STACK / MERGE 全套图形对比与失效率统计，支持一键导出 Excel 或单字符 TXT 晶圆图。",
      "prerequisites": [
        "对应测试程序已在【MAP分析设置】中完成规则建档"
      ],
      "steps": [
        "筛选加载晶圆清单：进入【统计分析 → MAP处理 → DPAT&GDBN分析】，按需输入 `LotNo`（晶圆批号）、`WaferID`（片号）、`PassBinNo`（默认 Bin1），设置 `BinSymbol`（默认选 `char`：当 Bin 号超过一位数时自动转为大写英文字母，保证导出 TXT 晶圆图对齐直观；也可选 `number` 数字形式），点击 `Load Data`。",
        "加载全套分析图：在 `Data List` 勾选目标晶圆数据，点击 `Load Chart`，系统自动关联该程序的 MAP 建档规则渲染全套对比图：\n  • `RAWMAP & ErrorMAP`：对比探针台原始 MAP 与测试数据 MAP，`ErrorMAP` 自动定位并高亮两者不一致的异常坐标数量；\n  • `FILTERMAP`：标记参数离群值坐标并计算 `FilterFailRate`；\n  • `DPAT`：按设定 Sigma 标记动态分布异常芯片位置及 `DPFailRate`；\n  • `GDBN`：标记周围邻居大面积失效的潜在隐患芯片位置及 `GDBNFailRate`；\n  • `STACK`：在 `LOT` 页叠加整批所有晶圆片 MAP，对同一坐标重复失效位置加深颜色定位探针卡或工艺固定坏点；\n  • `MERGE`：合并上述全部剔除规则输出最终良品数与综合失效率。",
        "导出 Wafer Map 文件：在任意 MAP 图右上角工具栏点击 `ExcelReport` 图标可导出带色块的 Excel 表格形式 MAP；点击 `TXTReport` 图标可导出产线机台通用的文本形式 MAP（点击相机图标可保存图片快照）。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/stat/p50.webp",
          "caption": "加载 DPAT&GDBN 图表及右上角 ExcelReport / TXTReport 导出按钮 (P50)"
        },
        {
          "src": "assets/pages/stat/p51.webp",
          "caption": "RAWMAP 与探针台/测试数据差异对比 ErrorMAP (P51)"
        },
        {
          "src": "assets/pages/stat/p53.webp",
          "caption": "GDBN 坏邻芯片识别结果图 (P53)"
        },
        {
          "src": "assets/pages/stat/p55.webp",
          "caption": "MERGE 综合合并后最终 MAP 与失效率统计 (P55)"
        }
      ],
      "related": [
        "stat-map-setup",
        "stat-analysis-report"
      ]
    },
    {
      "id": "abn-base-setup",
      "category": "生产异常管理",
      "system": "生产异常管理系统",
      "manual": "生产异常管理系统操作手册 V1.0",
      "title": "生产异常管理系统基础配置（工厂抄送邮箱 / 异常代码 / 员工二维码序列号 / 角色权限）",
      "menuPath": "生产异常管理系统 → 产品信息 / 工厂管理 / 配置 / 公司管理 / 系统",
      "keywords": [
        "异常分类配置",
        "Category code",
        "Abnormal code",
        "异常代码",
        "Abnormal Tips",
        "Dispose setup",
        "防堵防呆",
        "抄送邮箱",
        "角色管理",
        "用户管理",
        "二维码序列号"
      ],
      "intents": [
        "异常管理系统怎么配置默认抄送邮箱和工厂端人员",
        "怎么新增异常分类代码（Category code / Abnormal code）和用户角色权限"
      ],
      "summary": "配置生产异常管理系统的产品/工厂档案、多收件人默认抄送邮箱、低良率原因分类字典（Category & Abnormal Code）、处理意见模板及账户角色权限。",
      "prerequisites": [
        "具备异常管理系统管理员或维护专员权限"
      ],
      "steps": [
        "维护产品与工厂及默认抄送邮箱：在【产品信息】维护项目、产品名称、封装；在【公司管理 → 创建/配置工厂信息】（或【工厂管理 → 工厂信息】）点击 `New site` 创建工厂，点击 `Setup / 设置` 录入工厂端与内部默认抄送邮箱（**多个邮箱地址之间必须用英文逗号 `,` 隔开**），并在右侧 `NEW` 添加工厂端异常单处理人员。",
        "配置异常分类与处理字典：进入【配置】菜单，依次维护：\n  • `异常分类配置 (Category code)`：点击 `Create` 新增低良率归因大类；\n  • `异常代码 (Abnormal code)`：新建具体异常代码（支持复制快速创建）；\n  • `异常Tips补充说明 (Abnormal Tips)`：沉淀历史异常处理经验提示；\n  • `Dispose setup (处理设置)` 与 `防堵防呆`：预设标准处置动作意见与防呆拦截规则。",
        "维护内部人员二维码与系统权限：在【公司管理 → 人员信息】新增员工（点击序列号旁 `++` 可自动生成随机序列号，支持打印二维码/条形码供扫描登录操作）；在【系统 → 用户管理 / 角色管理 / 更改密码】执行账号新建、审核、锁定/解锁及角色权限分配。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/abn/p5.webp",
          "caption": "产品/封装配置与工厂抄送邮箱英文逗号分隔设置 (P5)"
        },
        {
          "src": "assets/pages/abn/p14.webp",
          "caption": "异常分类 Category code 与异常代码 Abnormal code 维护 (P14)"
        },
        {
          "src": "assets/pages/abn/p18.webp",
          "caption": "默认抄送邮箱与员工二维码序列号配置 (P18)"
        }
      ],
      "related": [
        "abn-create-submit",
        "abn-te-process"
      ]
    },
    {
      "id": "abn-create-submit",
      "category": "生产异常管理",
      "system": "生产异常管理系统",
      "manual": "生产异常管理系统操作手册 V1.0",
      "title": "提交低良率 / Bin 超标 / EQC 生产异常立案（工厂端与内部端）",
      "menuPath": "生产异常管理系统 → 工厂管理 → 异常立案（或 异常管理 → 异常立案）",
      "keywords": [
        "异常立案",
        "提异常单",
        "低良率",
        "良率不达标",
        "Bin超标",
        "EQC失效",
        "Draft",
        "Investigation",
        "Team Contacts",
        "工作令号",
        "订单号"
      ],
      "intents": [
        "工厂产线发现低良率或Bin超标怎么在系统里提异常单",
        "为什么异常立案填了产品型号却关联不到对应的TE工程师",
        "异常单Draft和Investigation状态有什么区别"
      ],
      "summary": "工厂端或公司内部发起生产质量异常反馈单，自动关联测试数据与负责 TE，并发送异常反馈通知邮件进入调查分析流程。",
      "prerequisites": [
        "已完成对应产品型号、工厂联系人及默认抄送邮箱配置"
      ],
      "steps": [
        "进入立案入口：工厂账号进入【工厂管理 → 异常立案】，内部人员进入【异常管理 → 异常立案】，点击【异常立案】按钮打开新建界面。",
        "规范填写必填批次与失效信息：\n  • `主要失效`（必填）：选择「良率不达标」、「Bin 超标」或「EQC 失效」；\n  • `订单号`（必填）：输入后按回车或点击右侧 `++` 自动带出关联信息；\n  • `产品型号`（必填）：**严禁包含备注信息后缀**，否则系统无法自动匹配对应的负责 TE；\n  • `工作令号`（必填）：用于系统后台自动抓取关联测试 Datalog，务必按标准格式准确填写；\n  • `组装批号`（必填）及 `问题说明`（详述产线已做的验证动作与现象）；\n  • 上传报告：`异常报告` 为必传项（试验批传异常报告，量产批传异常报告或结批良率报告），`FA 报告` 与 `良率报告` 可选；\n  • 主要失效 Bin：最多录入失效比例**最高的 4 个 Bin**，超出 4 个的其余次要 Bin 无需录入。",
        "关联联系人（Team Contacts）：点击 `A/T Site TE` 选择工厂 TE；点击 `对应 TE` 选择该产品型号匹配的内部 TE（若未匹配到，点击右侧 `>>Default` 自动指派默认接收人）。",
        "保存草稿或正式提交：\n  • 若暂不发通知仅暂存，点击【保存/添加信息】，记录处于 `Draft`（草稿）状态，仍可随时查看和编辑；\n  • 确认无误后点击【提交】，系统自动向对应 TE 发送《异常反馈通知》邮件并抄送默认邮箱，记录转为 `Investigation`（调查中）状态（此时工厂端仅可查看，不可再编辑）。"
      ],
      "notes": [
        "关键防错：`产品型号` 若手误带了括号或备注后缀会导致选不出负责 TE；`工作令号` 若填错格式会导致后续 TE 分析页抓不到 FT Datalog 测试数据。"
      ],
      "images": [
        {
          "src": "assets/pages/abn/p6.webp",
          "caption": "异常立案待处理列表与状态机说明 (P6)"
        },
        {
          "src": "assets/pages/abn/p7.webp",
          "caption": "新建异常记录各必填字段规范与 Team Contacts 选择 (P7)"
        }
      ],
      "related": [
        "abn-edit-initiate",
        "abn-te-process",
        "abn-site-close"
      ]
    },
    {
      "id": "abn-edit-initiate",
      "category": "生产异常管理",
      "system": "生产异常管理系统",
      "manual": "生产异常管理系统操作手册 V1.0",
      "title": "编辑草稿异常单或处置被退回（Initiate 状态）的异常记录",
      "menuPath": "生产异常管理系统 → 工厂管理/异常管理 → 异常立案（待处理）",
      "keywords": [
        "Initiate",
        "退回异常",
        "编辑异常记录",
        "Notice",
        "工厂处置退回单"
      ],
      "intents": [
        "TE把异常单退回给工厂（Initiate状态）后怎么编辑和回复处理意见",
        "Draft草稿状态的异常单怎么修改并补发通知"
      ],
      "summary": "针对尚未提交的草稿（Draft）或被设计公司退回需工厂补充验证处置（Initiate）的异常单进行二次编辑与反馈提交。",
      "prerequisites": [
        "异常记录当前处于 `Draft` 或 `Initiate` 状态"
      ],
      "steps": [
        "编辑异常内容（Draft 或 Initiate 状态均可）：在待处理列表点击【查看 / View】按钮打开详情弹窗，点击右下角【编辑 / Edit】按钮进入编辑页，修改补充后点击【保存】；如需发送异常通知邮件，点击 `Notice` 按钮。",
        "反馈退回单处理意见（Initiate 状态专属）：当 TE 选择「保存/退回工厂」后，记录变为 `Initiate` 状态，操作栏显示【查看】和【处置】两个按钮；点击【处置】查看 TE 下达的要求及历史记录，在上方【处理意见】栏录入产线验证或处置结果，点击【确认】即完成回复并发送异常处理通知邮件。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/abn/p8.webp",
          "caption": "查看页右下角 Edit 编辑与退回单【处置】意见提交 (P8)"
        }
      ],
      "related": [
        "abn-create-submit",
        "abn-site-close"
      ]
    },
    {
      "id": "abn-te-process",
      "category": "生产异常管理",
      "system": "生产异常管理系统",
      "manual": "生产异常管理系统操作手册 V1.0",
      "title": "TE 异常分析（Process）：原因归类、内部跨部门协同与同晶圆/同型号 Datalog 比对",
      "menuPath": "生产异常管理系统 → 异常管理 → 异常分析 → 待处理 → Process",
      "keywords": [
        "异常分析",
        "Process",
        "Abnormal Category",
        "Rootcause",
        "Internal Analysis",
        "内部分析",
        "Datalog Information",
        "Same Wafer Lot",
        "Same Device",
        "C.ANA"
      ],
      "intents": [
        "TE收到异常反馈后怎么进系统做原因分析和拉其他部门协同分析",
        "异常分析页面怎么直接调取该批次测试数据和同Wafer批次做对比"
      ],
      "summary": "Design House 质量/测试工程师的核心分析工作台：归类低良率根因、向内部部门发起带邮件链接的协同分析请求，并一键联动 DAS 比对同晶圆批或同型号量产 Datalog。",
      "prerequisites": [
        "异常记录已提交并处于 `Investigation` 或 `Initiate` 状态"
      ],
      "steps": [
        "进入异常处理工作台：登录系统进入【异常管理 → 异常分析 → 待处理】（也可在【我的事项 → 异常-待处理 / 分析-待处理】进入），点击目标批次的 `Process` 按钮。",
        "定义异常原因分类（Abnormal Information）：核对批次信息（Lot Information 由工厂反馈不可改），在 `Abnormal Category` 选择定义该批低良率的原因类型（初期未知可暂缓，但**结案前必须完成分类**，未分类条目在列表会显示 `⊕Rootcause` 提示）。",
        "发起内部跨部门协同（Internal Analysis）：切换到 `Internal Analysis` 页，点击【新增分析】，选择协同部门（职责）、协同分析者、目标完成时间、抄送人（增加 CC）并填写具体分析要求，点击【提交请求】。被指派人会收到含直达链接的邮件，登录后点击【分析】即可录入意见、上传报告并签核提交。",
        "直接检查与横向比对测试数据（Datalog Information）：切换到 `Datalog Information` 页：\n  • `FT Datalog` 栏自动抓取当前异常批次测试数据，点击 `DATA ANA.` 直接跳转数据分析页，`Soft Bin Information` 展示所有超标 Soft Bin 明细；\n  • `Same Wafer Lot` 栏自动列出同一晶圆批（Wafer Lot）拆分出的其他组装批（Assembly Lot）数据供横向排查晶圆来料问题；\n  • `Same Device` 栏列出同产品型号其他正常量产批次，点击 `DATA ANA.` 看单批报告，或点击 `C.ANA` 将正常批次与当前异常批次一键合并做对比分析！"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/abn/p9.webp",
          "caption": "异常分析待处理状态说明与 Process 入口 (P9)"
        },
        {
          "src": "assets/pages/abn/p10.webp",
          "caption": "Abnormal Category 低良率原因分类界面 (P10)"
        },
        {
          "src": "assets/pages/abn/p11.webp",
          "caption": "Internal Analysis 新增跨部门协同分析请求 (P11)"
        },
        {
          "src": "assets/pages/abn/p12.webp",
          "caption": "Site Disposition 与 Datalog Information 同晶圆/同型号一键对比 (P12)"
        }
      ],
      "related": [
        "abn-create-submit",
        "abn-site-close",
        "das-detail-operate"
      ]
    },
    {
      "id": "abn-site-close",
      "category": "生产异常管理",
      "system": "生产异常管理系统",
      "manual": "生产异常管理系统操作手册 V1.0",
      "title": "下达工厂处置意见（仅通知 vs 退回工厂）与异常结案（CloseEvent 三大前置条件）",
      "menuPath": "生产异常管理系统 → 异常管理 → 异常分析 → Process（Site Disposition） / CloseEvent",
      "keywords": [
        "Site Disposition",
        "通知工厂",
        "退回工厂",
        "整批续流",
        "整批报废",
        "异常结案",
        "CloseEvent",
        "Close",
        "无法结案",
        "OpenRequest"
      ],
      "intents": [
        "TE怎么给测试厂下达整批续流、复测或报废的处置指令",
        "保存/仅通知工厂和保存/退回工厂有什么区别",
        "为什么异常单没有CloseEvent按钮或者点Close结案失败"
      ],
      "summary": "向测试厂下达扣押批次处置指令（续流/复测/报废等），并在满足全部闭环条件后执行 CloseEvent 结案归档。",
      "prerequisites": [
        "已完成异常根因分析"
      ],
      "steps": [
        "下达工厂处置指令：在异常 `Process` 页面切换到 `Site Disposition` 标签页，点击【新增处置】，选择「处置」方式（如整批续流、整批报废、复测验证等），填写详细说明并按需上传报告。",
        "选择下发模式（二选一，系统均自动发邮件给工厂）：\n  • 点击【保存/仅通知工厂】：适用于最终定案通知，工厂无需在系统内回填操作，直接按指令对产线扣押批次执行放行或报废即可；\n  • 点击【保存/退回工厂】：适用于需工厂重测或补充信息，该异常单状态将转为需工厂处理（`Initiate`），显示在工厂端主界面待办中。",
        "执行异常结案（CloseEvent）：返回【异常分析 → 待处理】列表，当条目出现 `CloseEvent` 按钮（或在详情页点 `Close`）时点击即可结案；已结案记录切换至 `All Events`（所有事项）查看，待处理页也支持筛选并报表导出所有 `Pending` 记录。"
      ],
      "notes": [
        "【三大不可结案红线】存在以下任一情形时系统禁止结案（不会出现 `CloseEvent`）：\n  1. 尚未通过 `Site Disposition` 通知工厂处理方式；\n  2. 存在未完结的 `Open Request / Open Item`（即 `Internal Analysis` 要求内部其他部门协同分析但对方尚未提交反馈）；\n  3. 尚未在 `Abnormal Category` 定义低良率原因分类（列表显示 `⊕Rootcause`）。"
      ],
      "images": [
        {
          "src": "assets/pages/abn/p9.webp",
          "caption": "CloseEvent、⊕Rootcause 与 OpenRequest 状态判读 (P9)"
        },
        {
          "src": "assets/pages/abn/p12.webp",
          "caption": "Site Disposition 新增处置：仅通知工厂 vs 退回工厂 (P12)"
        },
        {
          "src": "assets/pages/abn/p13.webp",
          "caption": "Team Contacts 核对与异常结案三大限制条件 (P13)"
        }
      ],
      "related": [
        "abn-te-process",
        "abn-edit-initiate"
      ]
    },
    {
      "id": "das-login-upload",
      "category": "DAS 数据分析",
      "system": "DAS 数据分析系统",
      "manual": "DAS 操作手册 Rev3.0",
      "title": "DAS 系统登录、支持 ATE 平台与数据格式、个人/量产库上传及报表水印设置",
      "menuPath": "http://das.winner-solution.com/ → Upload / SET MARK / Change Password",
      "keywords": [
        "DAS登录",
        "das.winner-solution.com",
        "stdf",
        "csv",
        "jdf",
        "spd",
        "V93K",
        "J750",
        "STS8200",
        "ETS88",
        "ETS300",
        "数据上传",
        "个人数据库",
        "量产数据库",
        "水印",
        "SET MARK"
      ],
      "intents": [
        "DAS数据分析系统网址是多少，支持哪些测试机平台和数据格式",
        "怎么在DAS手动上传多个STDF数据文件并新建文件夹管理",
        "怎么给DAS导出的报表设置水印"
      ],
      "summary": "登录伟诺 DAS 芯片测试数据分析系统，了解个人数据库与 FTP 量产数据库机制，批量上传 STDF 等原始测试数据并配置个人报表水印。",
      "prerequisites": [
        "拥有 DAS 系统账号；支持 stdf / xls / csv / spd / jdf / log / zip 格式，兼容 ETS88/200/300/463、V93K、J750、STS8200/8107、ASL1000、TR6810/6850、CTA8280 等主流 ATE 平台"
      ],
      "steps": [
        "系统登录与基础设置：浏览器访问 `http://das.winner-solution.com/` 登录；在 `Change Password` 可修改密码；在 `SET MARK` 模块可设置自定义水印（自动叠加在系统生成的报表与数据分布图上）。",
        "区分两类数据库入口：\n  • **个人数据库**（`DATA ANA.` 工程数据分析、`TEST VRY.` 测试验证）：手动上传的数据仅上传者本人可见；其中 `TEST VRY.` 比常规页面多出 `GRR Analysis`、`TCS Analysis` 和 `compare Analysis` 三大验证功能；\n  • **量产数据库**（`CP DATA / FT DATA / WAT DATA / WFT DATA`、`CP/FT MERGED DATA`、`TPL DATA`）：配置工厂 FTP 后自动定时抓取入库，全员账号可访问。",
        "手动批量上传与文件夹管理：进入 `DATA ANA.` 或 `TEST VRY.` 点击 `Upload` 打开上传页；可先点【新建】创建文件夹/子文件夹归类（注意：删除文件夹前必须先清空其内所有数据文件），随后选择文件（支持按住 `Ctrl` 或 `Shift` 键多选文件批量上传），系统将自动解析批号、平台、良率、参数数与站别。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/das/p6.webp",
          "caption": "DAS 用户水印设置、个人/量产库与支持格式平台列表 (P6)"
        },
        {
          "src": "assets/pages/das/p7.webp",
          "caption": "手动批量上传（Ctrl/Shift 多选）与 FTP 自动上传 (P7)"
        },
        {
          "src": "assets/pages/das/p8.webp",
          "caption": "文件夹管理及 DATA ANA. / TEST VRY. 模块区别 (P8)"
        }
      ],
      "related": [
        "das-data-process",
        "das-detail-operate",
        "grr-config-analyze"
      ]
    },
    {
      "id": "das-data-process",
      "category": "DAS 数据分析",
      "system": "DAS 数据分析系统",
      "manual": "DAS 操作手册 Rev3.0",
      "title": "DAS 数据处理：初复测合并（MergeFile）、按 Site 拆分（SplitFile）、手动解析与数据编辑",
      "menuPath": "DAS 数据列表顶部工具栏（Reload / Delete / Process Datalog / MergeFile / SplitFile / Show Columns）及 Operate 栏",
      "keywords": [
        "MergeFile",
        "合并数据",
        "初复测合并",
        "FT",
        "RT",
        "SplitFile",
        "按Site拆分",
        "Process Datalog",
        "Show Columns",
        "下载CSV",
        "下载Excel",
        "数据编辑"
      ],
      "intents": [
        "怎么在DAS里把初测FT和复测RT多个数据文件合并成一个",
        "怎么把一个Multi-site测试数据按Site拆分成多个独立文件",
        "DAS数据列表Operate栏那6个小图标分别是什么功能"
      ],
      "summary": "对上传后的测试 Datalog 进行重解析、多文件初复测智能合并、按工位（Site）拆分、字段显示定制及 CSV/Excel/原始格式一键下载。",
      "prerequisites": [
        "数据文件已上传至 DAS 任意数据库列表"
      ],
      "steps": [
        "选中与基础维护：单击任意行高亮选中（按住 `Ctrl` 或 `Shift` 可多选）；点 `Reload` 刷新列表；点 `Delete` 删除选中文件；若某文件未自动解析，选中后点击 `Process Datalog` 手动触发解析；点 `Show Columns` 可自定义表头显示列（点击任意列头可排序，列宽可拖拽）。",
        "多文件初复测智能合并（MergeFile）：按住 Ctrl/Shift 选中多个测试数据文件，点击 `MergeFile` 并输入合并后的新文件名——系统会自动识别初测（`FT`）与复测（`RT`）属性、自动筛除复测覆盖前的 Fail Bin（默认 `BIN 1,2,3,4` 为 Pass Bin，合并弹窗支持自定义 Pass Bin），合并结果自动存入 `DATA ANA.` 并生成整合后的 Test Summary。",
        "按工位拆分数据（SplitFile）：选中单个多工位数据文件，点击 `SplitFile`，系统自动按 `Test Sites` 将其拆分为多个后缀带 `site_x` 的独立文件（原始未拆分文件仍完整保留在库中）。",
        "使用 Operate 栏 6 大快捷图标（从左至右）：\n  1. `Detail Analysis`：进入详细参数统计分析界面；\n  2. `BIN Analysis`：进入良率与 Bin 分档分析界面；\n  3. `Download CSV`：将数据转为 CSV 格式下载；\n  4. `Download EXCL`：将数据转为 Excel 格式下载；\n  5. `Edit`：编辑修正解析后的数据名称、测试批号、测试平台、程序名称、测试站别及数据类别；\n  6. `Download raw data`：下载原始测试数据文件。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/das/p10.webp",
          "caption": "MergeFile 初复测合并与 SplitFile 按 Site 拆分操作 (P10)"
        },
        {
          "src": "assets/pages/das/p11.webp",
          "caption": "Operate 栏 6 大操作图标功能对照图解 (P11)"
        }
      ],
      "related": [
        "das-login-upload",
        "das-detail-operate",
        "das-bin-multilot-compare"
      ]
    },
    {
      "id": "das-detail-operate",
      "category": "DAS 数据分析",
      "system": "DAS 数据分析系统",
      "manual": "DAS 操作手册 Rev3.0",
      "title": "DAS 详细参数分析（Detail Analysis）、单参数重设 Limit 试算与导出 Excel / PPT 报告",
      "menuPath": "DAS 数据列表 → Operate 栏第 1 个图标（Detail Analysis） → 单参数 Operate",
      "keywords": [
        "Detail Analysis",
        "Test Summary Report",
        "CPK",
        "导出Excel",
        "导出PPT",
        "Export All PPT",
        "重设Limit",
        "6*sigma",
        "热点图",
        "复测对比图",
        "IQR"
      ],
      "intents": [
        "怎么在DAS查看所有测试项的CPK并导出带分布图的Excel或PPT报告",
        "怎么在不改原文件的情况下临时调整某个参数的上下限Limit重算CPK和良率",
        "怎么看CP参数在晶圆Map上的热点分布图和初复测Bin转移图"
      ],
      "summary": "生成全参数 Test Summary Report（含 Min/Max/Mean/Stdev/CPU/CPL/CPK），支持一键导出完整 Excel/PPT 图表报告，或下钻单参数模拟调整 Limit 及查看晶圆热点图。",
      "prerequisites": [
        "测试数据已在 DAS 解析完成（状态为 Processed）"
      ],
      "steps": [
        "进入并配置全局分析选项：点击数据行 `Operate` 栏第 1 个按钮进入 `Detail Analysis`，在分析选项区设定：\n  • `Filter`：`All Data`、`Robust Data`（按四分位距 `IQR * n` 剔除离群值，`n` 填在 `Set NO`）或 `Filter by Sigma`（按 `Sigma * n` 过滤）；\n  • 按需选择特定 `Site #`、`Ana Bins`、`Retest`（复测或 Wafer Map）、`Chart Type`、`Chart Fit`（侧重 Limit 内数据或整体数据），点击下方 `Submit` 刷新 `Test Summary Report`。",
        "一键导出 Excel 或 PPT 报告：\n  • `Export Report` / `Export Selected Report (Excel)`：导出全部或勾选测试项的 Summary 表及参数分布图为 **Excel**；\n  • `Export All PPT` / `Export Selected Report (PPT)`：导出全部或勾选测试项的 Summary 表及分布图为 **PPT 汇报幻灯片**。",
        "下钻单参数模拟调参（Operate）：在 `Test Summary Report` 表格中点击某一项参数的 `Operate` 按钮进入单参数深潜页：\n  • 可手动输入新的 `Lower Limit / Upper Limit`（或点快捷按钮 `setLimit = 6*sigma`、`setFilterWithLimit`、`clearLimit`）并点 `Submit`，实时重算该参数在新规格下的良率、CPK 及四种图形（Line / Histogram / Run / Box Chart）；\n  • **CP 晶圆专属视图**：自动绘制该参数值按 20 等份着色的 **Wafer Mapping 热点分布图**（直观观察晶圆工艺环形分布或 Reticle 相关性）；\n  • **初复测转移气泡图**：若含复测数据，自动展示各原始 Fail Bin 复测后转为 Pass（绿点）、维持原 Fail Bin（蓝点）或跳变至其他 Fail Bin（紫点）的数量。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/das/p13.webp",
          "caption": "Detail Analysis 过滤选项（Robust IQR / Sigma）配置 (P13)"
        },
        {
          "src": "assets/pages/das/p14.webp",
          "caption": "Test Summary Report 指标与导出 Excel / PPT 按钮 (P14)"
        },
        {
          "src": "assets/pages/das/p16.webp",
          "caption": "单参数自定义 Lower/Upper Limit 与 6*sigma 快捷按钮 (P16)"
        },
        {
          "src": "assets/pages/das/p17.webp",
          "caption": "CP 参数晶圆热点分布图与初复测 Fail Bin 转移图 (P17)"
        }
      ],
      "related": [
        "das-corr-calc-comp-stack",
        "das-bin-multilot-compare"
      ]
    },
    {
      "id": "das-corr-calc-comp-stack",
      "category": "DAS 数据分析",
      "system": "DAS 数据分析系统",
      "manual": "DAS 操作手册 Rev3.0",
      "title": "DAS 进阶参数分析：相关性（Correlation）、四则合并计算（Calculate）、修调对比（Comparison）与堆栈分析（Stack）",
      "menuPath": "DAS → Detail Analysis 页面顶部四大进阶按钮（Correlation / Calculate item / Comparison / Stack Analysis）",
      "keywords": [
        "Correlation Analysis",
        "Calculate item",
        "参数加减乘除",
        "Comparison Analysis",
        "Vref Trim",
        "Stack Analysis",
        "堆栈分析"
      ],
      "intents": [
        "DAS怎么把两个测试项做加减乘除四则运算生成新分布图",
        "怎么在DAS里对比Vref Trim修调前后的两个参数分布变化"
      ],
      "summary": "在单批 Detail Analysis 内针对两个或多个关联参数进行散点相关性分析、加减乘除衍生参数计算、修调前后分布对比及分工位堆栈稳定性分析。",
      "prerequisites": [
        "已进入某条数据的 `Detail Analysis` 页面"
      ],
      "steps": [
        "双参数相关性分析（Correlation Analysis）：在参数表中勾选两个关联参数（如 `Vref` 修调前与修调后），点击 `Correlation Analysis`；在选项中确认 `Item X / Item Y`、过滤模式（`All Data / Robust Data / Custom` 自定义区间）、`Site #` 与 `Ana Bins`，提交查看散点相关性区间图。",
        "双参数四则运算（Calculate item）：勾选两个参数点击 `Calculate Item`，选定 `Item A` 与 `Item B`，在 `Formula` 选择合并计算公式（**加 / 减 / 乘 / 除**）及过滤条件，系统按 Site 分类输出衍生计算结果的 Line、Histogram、Run 与 Box Chart（常用于计算温漂差值、压差或比率）。",
        "双参数分布对比（Comparison Analysis）：勾选两个参数点击 `Comparison Analysis`，选择过滤方式（`All Data / Robust Data / By 6 Sigma`）后点 `Submit`，同屏对比两参数的数据分布图、参数变化图、Run Chart 与箱型图，快速判定 Trim 修调效果。",
        "堆栈分析（Stack Analysis）：选择一条或多条数据进入 `Stack Analysis`，设置 `Sample Size`（样本容量）与 `Stack Limit`（数据栈界限值），按各 Site 输出 Run Chart 与统计汇总表。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/das/p19.webp",
          "caption": "Correlation Analysis 修调前后散点分布图 (P19)"
        },
        {
          "src": "assets/pages/das/p21.webp",
          "caption": "Calculate item 双参数加减乘除计算结果 (P21)"
        },
        {
          "src": "assets/pages/das/p23.webp",
          "caption": "Comparison Analysis 四图联动对比 Trim 前后表现 (P23)"
        }
      ],
      "related": [
        "das-detail-operate",
        "stat-gbd-datalog"
      ]
    },
    {
      "id": "das-bin-multilot-compare",
      "category": "DAS 数据分析",
      "system": "DAS 数据分析系统",
      "manual": "DAS 操作手册 Rev3.0",
      "title": "DAS BIN 分档良率分析（CP 复测 XY 覆盖）、多批次对比（Multi Lots）与测试项对比导出 PPT",
      "menuPath": "DAS 数据列表 → BIN Analysis / Multi Lots Analysis / TEST VRY. → compare Analysis",
      "keywords": [
        "BIN Analysis",
        "Site差异",
        "Yield Summary",
        "Retest覆盖",
        "Modify XY",
        "Multi Lots Analysis",
        "多批次对比",
        "compare Analysis",
        "Export PPT"
      ],
      "intents": [
        "DAS怎么对比各个Test Site之间的良率和Fail Bin差异",
        "CP晶圆测试含复测数据时怎么防止Fail数量被重复计算",
        "怎么对比多个批次的良率趋势和参数差异并导出PPT"
      ],
      "summary": "按工位（Site）剖析良率与 Fail Bin 构成（支持 CP 晶圆坐标复测覆盖），或跨多个数据批次横向对比良率趋势与全测试项分布差异。",
      "prerequisites": [
        "数据已上传并解析完成"
      ],
      "steps": [
        "单批 BIN 分档与各 Site 差异分析（BIN Analysis）：点击数据行 `Operate` 栏第 2 个按钮进入 `BIN Analysis`：\n  • **CP 晶圆复测必勾项**：若为 Wafer CP 含复测数据，**务必勾选 `Retest`（按 X、Y 坐标覆盖正常测试数据）**，否则复测颗数会被重复累加导致总数失真！按需也可使用 `Modify XY per Site#` 修正坐标，或在 `Set Pass Bin` 自定义良品 Bin（系统默认 Bin 1,2,3,4 为 Pass）；\n  • 在 `Yield Summary` 表按 `Site no.` 横向对比各工位良率与各 Bin 占比（排查单 Site 治具接触不良），点击表中任意**蓝色高亮数字**可直接下钻到该指定 Fail Bin 的参数详情页。",
        "多批次良率与参数趋势对比（Multi Lots Analysis）：在数据列表按住 Ctrl/Shift **先勾选多个数据文件**，点击顶部 `Multi Lots Analysis`，系统自动生成各批次的 `Failed Bin Analysis` 与 `Test Yield Trend` 对比图；选择具体 `Item ID` 参数后可生成跨批次折线、柱状、箱线、参数对比及散点图（点击 `File0` 等链接可跳回单批详情）。",
        "测试验证项横向对比并导出 PPT（compare Analysis）：在 `TEST VRY.` 模块勾选两条及以上数据，点击 `compare Analysis` 生成全测试项横向对比表；点击单行 `Operate` 可看该参数跨文件对比图，点击顶部 `Export PPT` 可将整套对比图表一键导出为 PPT。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/das/p26.webp",
          "caption": "BIN Analysis 选项（CP 复测勾选 Retest 坐标覆盖与重置 Pass Bin）(P26)"
        },
        {
          "src": "assets/pages/das/p27.webp",
          "caption": "按 Site 对比的 Yield Summary（蓝字可下钻）与 Fail Bin 图表 (P27)"
        },
        {
          "src": "assets/pages/das/p28.webp",
          "caption": "Multi Lots Analysis 多批次良率与失效 Bin 对比 (P28)"
        },
        {
          "src": "assets/pages/das/p33.webp",
          "caption": "TEST VRY. 模块 compare Analysis 测试项对比导出 PPT (P33)"
        }
      ],
      "related": [
        "das-data-process",
        "das-detail-operate"
      ]
    },
    {
      "id": "das-tcs",
      "category": "DAS 数据分析",
      "system": "DAS 操作手册 Rev3.0",
      "title": "DAS TCS（Test Capability Study 测试能力研究）分析与 Excel 报告导出",
      "menuPath": "DAS → TEST VRY.（测试验证模块） → TCS Analysis → Download Report",
      "keywords": [
        "TCS",
        "Test Capability Study",
        "测试能力研究",
        "TCS报告",
        "TEST VRY"
      ],
      "intents": [
        "怎么做TCS测试能力研究分析并导出TCS报告",
        "TCS测试需要准备多少颗样品"
      ],
      "summary": "评估 ATE 测试方案对重复性（噪音）与重现性（测试仪、场地、硬件）不确定度的控制能力，自动生成并导出 Excel 格式 TCS 报告。",
      "prerequisites": [
        "数据必须上传至个人数据库的 `TEST VRY.`（测试验证）模块，且各测试项名称必须唯一不重名"
      ],
      "steps": [
        "按 Setup 总数准备最少样品量：计算总测试设置数 `Total Setups = 工位数(Sites) × 测试板数(Boards) × 测试机数(Testers)`，按标准表准备样品：\n  • `4 ~ 8` 个 Setups：最少 **30 颗** 样品；\n  • `9 ~ 16` 个 Setups：最少 **16 颗** 样品；\n  • `17 ~ 32` 个 Setups：最少 **8 颗** 样品；\n  • `> 32` 个 Setups：最少 **4 颗** 样品；\n  建议同时测试多站点设置的所有站点，并确保所有测试项具有不同的名称。",
        "上传并生成 TCS 报告：将采集好的测试数据上传至 DAS 的 `TEST VRY.` 模块，勾选对应数据文件，点击顶部 `TCS Analysis` 按钮。",
        "下载报告：系统自动完成分析计算并展示 `TCS report`，点击 `Download Report` 即可导出为 Excel 文件。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/das/p32.webp",
          "caption": "TCS 样品数量对照表与 TCS Analysis 报告下载 (P32)"
        }
      ],
      "related": [
        "grr-collect-rules",
        "grr-config-analyze"
      ]
    },
    {
      "id": "grr-collect-rules",
      "category": "GRR 量具分析",
      "system": "DAS 数据分析系统",
      "manual": "GRR 操作手册 Rev2.0",
      "title": "GRR 量具重复性与再现性数据采集规范（样品数量表、Site 移位轮换表与 15 倍延时防温漂）",
      "menuPath": "上机采集阶段（ATE 机台采集后上传至 DAS → TEST VRY.）",
      "keywords": [
        "GRR",
        "GR&R",
        "Repeatability",
        "Reproducibility",
        "样品数量",
        "数据搜集",
        "loop测试",
        "delay",
        "15倍",
        "发热",
        "温漂",
        "diagnostic",
        "calibration",
        "移位测试"
      ],
      "intents": [
        "做GRR测试需要准备多少颗样品、几台测试机、怎么轮换测试顺序",
        "GRR做loop重复测试时delay延时要设多久，为什么OS二极管电压会越测越高",
        "做GRR前测试机需要做Calibration校准吗"
      ],
      "summary": "新产品测试开发与跨平台转换时的核心采集 SOP：明确设备与样品数配比、多工位循环移位测法，以及防止芯片发热温漂的三大现场准则。",
      "prerequisites": [
        "至少准备 2 套测试设备（每颗样品在每套设备上至少测试 2 次），且测试机已通过 Diagnostic 诊断"
      ],
      "steps": [
        "确定最少样品数量（且样品总数必须大于 Site 数）：先计算 `Total Setups = Sites(工位数) × Boards(测试板数) × Testers(测试机台数)`：\n  • `Total Setups` 为 `4 ~ 8`：至少准备 **30 颗** 样品；\n  • `Total Setups` 为 `9 ~ 16`：至少准备 **16 颗** 样品（例如 `4 Sites × 2 套板 × 2 台机 = 16 Setups` → 需至少 16 颗样品）；\n  • `Total Setups` 为 `17 ~ 32`：至少准备 **8 颗** 样品；\n  • `Total Setups` 为 `> 32`：至少准备 **4 颗** 样品。",
        "按工位循环移位顺序采集（以 4 Sites、16 颗样品为例）：\n  • 第 1 轮：`Site1~4` 放入 `1, 2, 3, 4` 号样品（`5` 号待进）；\n  • 第 2 轮：`1` 号出，顺移放入 `2, 3, 4, 5` 号（`6` 号待进）；\n  • 依此类推直至第 16 轮 `16, 1, 2, 3` 全部轮转完毕（保证每颗样品遍历所有 Site），并将整套操作**重复 Loop 测试 30 次**。",
        "严格遵守三大现场数据收集注意事项：\n  1. **Loop 延时防自热温漂（极重要）**：收集 Repeatability 数据时，两次 Loop 之间的 `delay` 冷却时间必须足够长——**一般要求设为单次测试时间的 15 倍**！若不加 delay 或延时不足，芯片自热会导致典型温漂（例如 OS 测试的 diode 二极管电压随测试次数逐次爬升）从而导致 GRR 虚高失效；\n  2. **机台只需做 Diagnostic**：事前对测试机跑 `Diagnostic` 确保机台硬件在 Spec 正常范围内即可，无需专门做 `Calibration`（因为 GRR 本身就是验证包含机台在内的整套测试系统差异）；\n  3. **跨天采集控制环境一致**：不同 Setup 允许分几天取数（同时考量时间漂移），但前提是实验室温湿度等环境条件一致且机台 Pass Diagnostic。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/grr/p3.webp",
          "caption": "GRR 定义与 Total Setups 最少样品数量对照表 (P3)"
        },
        {
          "src": "assets/pages/grr/p4.webp",
          "caption": "4 Sites / 16 颗样品循环移位测试顺序表 (P4)"
        },
        {
          "src": "assets/pages/grr/p5.webp",
          "caption": "Loop 测试 15 倍延时防 Diode 发热温漂图示与 Diagnostic 说明 (P5)"
        }
      ],
      "related": [
        "grr-config-analyze",
        "das-tcs"
      ]
    },
    {
      "id": "grr-config-analyze",
      "category": "GRR 量具分析",
      "system": "DAS 数据分析系统",
      "manual": "GRR 操作手册 Rev2.0 / DAS 操作手册第 12 章",
      "title": "在 DAS 配置 GRR 文件信息（DUT / Board / Tester ID）、生成报告与评判标准解读",
      "menuPath": "http://das.winner-solution.com/ → TEST VRY. → Edit 配置 ID → GR&R Analysis → Download Report",
      "keywords": [
        "GRR分析",
        "GR&R Analysis",
        "DUT id",
        "Test Board id",
        "Tester id",
        "Serial Number",
        "GRR标准",
        "10%",
        "20%",
        "25%",
        "30%",
        "CPK 1.33",
        "Download Report"
      ],
      "intents": [
        "采集完GRR测试数据后怎么在DAS里配置DUT ID、板号和机台号并出GRR报告",
        "GRR小于多少算通过？DAS里为什么有些项标红高亮"
      ],
      "summary": "在 DAS 测试验证模块标注各数据文件的样品编号、测试板号与机台号，一键生成含 Repeatability / Reproducibility / CPK 的 Excel 报告并下钻排查标红超标项。",
      "prerequisites": [
        "已按 GRR 采集规范获取成对测试数据文件"
      ],
      "steps": [
        "上传至测试验证模块：登录 `http://das.winner-solution.com/`，进入个人数据库的 **`TEST VRY.`（测试验证）** 模块，点击 `Upload` 上传全部 GRR 测试数据文件。",
        "配置 DUT / Board / Tester 映射关系（两种方式）：\n  • 方式 A（系统内编辑）：点击每条数据右侧 `Operate` 栏第 4 个【Edit 编辑】按钮，整理文件名称并填写对应的 `DUT id`、`Test Board id`、`Tester id`（还可在弹窗红框处直接修正测试文件内的 `DUT ID`）；\n  • 方式 B（上传前预处理）：在可编辑格式的测试数据文件中直接修改好 `Serial Number` 后再上传。",
        "一键生成 GR&R 报告：勾选全部配置好的 GRR 数据文件，点击顶部 `GR&R Analysis` 按钮，系统自动输出包含 `LSL / USL / CP / CPK / STDEV / DUT / LTL / UTL / R.PT(重复性) / R.PD(再现性) / MGB / GR&R` 的完整报表。",
        "判读高亮项与下钻排查：\n  • **DAS 系统默认高亮阈值**：默认 `GR&R < 20%` 且 `CPK > 1.33` 判定为 `PASS`，不满足的参数行会自动**红色高亮**显示（用户可在界面自定义修改判定 Limit）；\n  • **行业与手册分级评判标准**：\n    - `GRR < 10%`：测试测量系统**很好（良好）**；\n    - `10% ≤ GRR ≤ 25%`（DAS 通用附件标准为 `10% ~ 30%`）：测试系统**可以接受**，视被测参数重要程度与改造成本决定是否优化；\n    - `GRR > 25%`（或 `> 30%`）：测试系统**不可接受 / 需要改进**，必须查明原因；\n  • 对红色高亮参数，直接点击该行 `Operate` 栏按钮即可下钻分布图与各 Site/Setup 曲线定位异常源。",
        "导出 Excel 报告：点击页面上方 `Download Report` 按钮，将完整 GR&R 分析报告下载为 Excel 格式归档。"
      ],
      "notes": [],
      "images": [
        {
          "src": "assets/pages/grr/p6.webp",
          "caption": "点击编辑配置 DUT id / Test Board id / Tester id 及启动 GR&R Analysis (P6)"
        },
        {
          "src": "assets/pages/grr/p7.webp",
          "caption": "GR&R 报告红色高亮项下钻排查与 Download Report 导出 Excel (P7)"
        },
        {
          "src": "assets/pages/grr/p8.webp",
          "caption": "GRR 分级评判标准（<10% / 10%~25% / >25%）与方差公式 (P8)"
        }
      ],
      "related": [
        "grr-collect-rules",
        "das-login-upload",
        "das-tcs"
      ]
    }
  ]
};
