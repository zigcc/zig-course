// 代码高亮主题：配色取自 zig-analyzer.dev 首页的代码演示
// scope 以 Shiki 自带的 Zig 语法为准，同时覆盖其他语言常用的通用 scope
import type { ThemeRegistration } from "shiki";

interface Palette {
  fg: string;
  keyword: string;
  type: string;
  func: string;
  builtin: string;
  string: string;
  number: string;
  param: string;
  field: string;
  comment: string;
}

const light: Palette = {
  fg: "#24292f",
  keyword: "#c2410c",
  type: "#0f766e",
  func: "#1d4ed8",
  builtin: "#9333ea",
  string: "#15803d",
  number: "#a16207",
  param: "#b45309",
  field: "#374151",
  // 参考站为 #8a8780，对比度约 3.4:1；加深到约 5:1 以保证注释可读
  comment: "#6f6c66",
};

const dark: Palette = {
  fg: "#e5e5e5",
  keyword: "#fb923c",
  type: "#5eead4",
  func: "#93c5fd",
  builtin: "#d8b4fe",
  string: "#86efac",
  number: "#fcd34d",
  param: "#fdba74",
  field: "#d4d4d4",
  comment: "#8c8c8c",
};

function createTheme(
  name: string,
  type: "light" | "dark",
  c: Palette,
): ThemeRegistration {
  return {
    name,
    type,
    colors: {
      "editor.background": type === "light" ? "#fbfaf7" : "#0d0d0d",
      "editor.foreground": c.fg,
    },
    tokenColors: [
      { settings: { foreground: c.fg } },

      // 注释：本教程注释以中文为主，中文没有真斜体（会被强行倾斜），因此不用斜体
      {
        scope: ["comment", "punctuation.definition.comment"],
        settings: { foreground: c.comment, fontStyle: "" },
      },
      {
        scope: ["keyword.todo"],
        settings: { foreground: c.keyword, fontStyle: "bold" },
      },

      // 关键字：const / pub / fn / return / if ...
      {
        scope: [
          "keyword",
          "storage",
          "storage.type.function",
          "storage.modifier",
          "entity.name.tag",
          "markup.heading",
        ],
        settings: { foreground: c.keyword, fontStyle: "bold" },
      },

      // 运算符与标点保持正文色
      {
        scope: ["keyword.operator", "punctuation", "meta.brace"],
        settings: { foreground: c.fg, fontStyle: "" },
      },

      // 类型：u16 / void / 自定义类型
      {
        scope: [
          "keyword.type",
          "storage.type",
          "entity.name.type",
          "entity.name.class",
          "entity.name.namespace",
          "support.type",
          "support.class",
          "support.type.property-name",
          "meta.object-literal.key",
        ],
        settings: { foreground: c.type, fontStyle: "" },
      },
      {
        scope: ["storage.type.function"],
        settings: { foreground: c.keyword, fontStyle: "bold" },
      },

      // 函数
      {
        scope: [
          "entity.name.function",
          "support.function",
          "meta.function-call entity.name.function",
          "entity.other.attribute-name",
        ],
        settings: { foreground: c.func },
      },

      // 内置函数：@import / @as ...
      {
        scope: ["support.function.builtin", "constant.character.escape"],
        settings: { foreground: c.builtin },
      },

      // 字符串
      {
        scope: ["string", "markup.inline.raw", "markup.fenced_code"],
        settings: { foreground: c.string },
      },

      // 数字与字面常量：666 / true / null / undefined
      {
        scope: [
          "constant.numeric",
          "constant.language",
          "keyword.constant",
          "constant.other",
        ],
        settings: { foreground: c.number, fontStyle: "" },
      },

      // 参数
      {
        scope: ["variable.parameter"],
        settings: { foreground: c.param, fontStyle: "italic" },
      },

      // 字段
      {
        scope: ["variable.other.property", "variable.other.member"],
        settings: { foreground: c.field },
      },

      // 变量
      {
        scope: ["variable", "variable.other"],
        settings: { foreground: c.fg },
      },

      // Markdown / diff
      {
        scope: ["markup.bold"],
        settings: { fontStyle: "bold" },
      },
      {
        scope: ["markup.italic"],
        settings: { fontStyle: "italic" },
      },
      {
        scope: ["markup.inserted"],
        settings: { foreground: c.string },
      },
      {
        scope: ["markup.deleted", "invalid"],
        settings: { foreground: c.keyword },
      },
    ],
  };
}

export const zigLight = createTheme("zig-course-light", "light", light);
export const zigDark = createTheme("zig-course-dark", "dark", dark);
