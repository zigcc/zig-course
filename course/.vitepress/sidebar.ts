import type { DefaultTheme } from "vitepress";

export default [
  {
    text: "前言",
    link: "/prologue",
  },
  {
    text: "什么是 Zig ？",
    link: "/",
  },

  {
    text: "环境配置",
    items: [
      {
        text: "环境部署",
        link: "/environment/install-environment",
      },
      {
        text: "编辑器",
        link: "/environment/editor",
      },
      {
        text: "zig 命令",
        link: "/environment/zig-command",
      },
    ],
  },
  {
    text: "Hello World",
    link: "/hello-world",
  },
  {
    text: "基础学习",
    items: [
      {
        text: "变量声明",
        link: "/basic/define-variable",
      },

      {
        text: "基本类型",
        collapsed: true,
        items: [
          {
            text: "数值类型",
            link: "/basic/basic_type/number",
          },
          {
            text: "字符与布尔值",
            link: "/basic/basic_type/char-and-boolean",
          },
          {
            text: "函数",
            link: "/basic/basic_type/function",
          },
        ],
      },
      {
        text: "高级类型",
        collapsed: true,
        items: [
          {
            text: "数组",
            link: "/basic/advanced_type/array",
          },
          {
            text: "向量",
            link: "/basic/advanced_type/vector",
          },
          {
            text: "指针",
            link: "/basic/advanced_type/pointer",
          },
          {
            text: "切片",
            link: "/basic/advanced_type/slice",
          },
          {
            text: "字符串",
            link: "/basic/advanced_type/string",
          },
          {
            text: "结构体",
            link: "/basic/advanced_type/struct",
          },
          {
            text: "枚举",
            link: "/basic/advanced_type/enum",
          },
          {
            text: "opaque",
            link: "/basic/advanced_type/opaque",
          },
        ],
      },
      {
        text: "联合类型",
        link: "/basic/union",
      },
      {
        text: "零位类型",
        link: "/basic/zero-type",
      },
      {
        text: "流程控制",
        collapsed: true,
        items: [
          {
            text: "条件",
            link: "/basic/process_control/decision",
          },
          {
            text: "循环",
            link: "/basic/process_control/loop",
          },
          {
            text: "switch匹配",
            link: "/basic/process_control/switch",
          },
          {
            text: "defer",
            link: "/basic/process_control/defer",
          },
          {
            text: "unreachable",
            link: "/basic/process_control/unreachable",
          },
        ],
      },

      {
        text: "可选类型",
        link: "/basic/optional_type",
      },
      {
        text: "错误处理",
        link: "/basic/error_handle",
      },
    ],
  },
  {
    text: "进阶学习",
    items: [
      {
        text: "类型转换",
        link: "/advanced/type_cast",
      },
      {
        text: "结果位置语义",
        link: "/advanced/result-location",
      },
      {
        text: "内存管理",
        link: "/advanced/memory_manage",
      },

      {
        text: "编译期",
        link: "/advanced/comptime",
      },
      {
        text: "反射",
        link: "/advanced/reflection",
      },
      {
        text: "异步",
        link: "/advanced/async",
      },
      {
        text: "汇编",
        link: "/advanced/assembly",
      },
      {
        text: "原子操作",
        link: "/advanced/atomic",
      },
      {
        text: "与 C 交互",
        link: "/advanced/interact-with-c",
      },
      {
        text: "未定义行为",
        link: "/advanced/undefined_behavior",
      },
    ],
  },
  {
    text: "工程化",
    items: [
      {
        text: "包管理",
        link: "/engineering/package_management",
      },
      {
        text: "构建系统",
        link: "/engineering/build-system",
      },
      {
        text: "单元测试",
        link: "/engineering/unit-test",
      },
      {
        text: "风格指南",
        link: "/engineering/style_guide",
      },
    ],
  },
  {
    text: "示例",
    items: [
      {
        text: "echo server",
        link: "/examples/echo_tcp_server",
      },
    ],
  },
  {
    text: "版本说明",
    collapsed: true,
    items: [
      {
        text: "0.17.0 升级指南",
        link: "/update/upgrade-0.17.0",
      },
      {
        text: "0.17.0 版本说明",
        link: "/update/0.17.0-description",
      },
      {
        text: "0.16.0 升级指南",
        link: "/update/upgrade-0.16.0",
      },
      {
        text: "0.16.0 版本说明",
        link: "/update/0.16.0-description",
      },
      {
        text: "0.15.1 升级指南",
        link: "/update/upgrade-0.15.1",
      },
      {
        text: "0.15.1 版本说明",
        link: "/update/0.15.1-description",
      },
      {
        text: "0.14.0 升级指南",
        link: "/update/upgrade-0.14.0",
      },
      {
        text: "0.14.0 版本说明",
        link: "/update/0.14.0-description",
      },

      {
        text: "0.13.0 升级指南",
        link: "/update/upgrade-0.13.0",
      },
      {
        text: "0.13.0 版本说明",
        link: "/update/0.13.0-description",
      },
      {
        text: "0.12.0 升级指南",
        link: "/update/upgrade-0.12.0",
      },
      {
        text: "0.12.0 版本说明",
        link: "/update/0.12.0-description",
      },
    ],
  },
  {
    text: "附录",
    items: [
      {
        text: "贡献者",
        link: "/appendix/contributors",
      },
      {
        text: "贡献者公约",
        link: "/appendix/contributor-covenant",
      },
      {
        text: "社区与资源",
        link: "/appendix/community",
      },
      {
        text: "第三方项目",
        link: "/appendix/well-known-lib",
      },
    ],
  },
  {
    text: "后记",
    link: "/epilogue",
  },
] as DefaultTheme.Sidebar;
