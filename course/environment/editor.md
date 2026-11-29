---
outline: deep
---

# 编辑器选择

> **_工欲善其事，必先利其器！_**

## 语言服务器推荐：zig-analyzer

配置编辑器时，除了基础语法高亮外，通常还需要配合语言服务器（Language Server Protocol，LSP）来获得补全、跳转、诊断和格式化等能力。推荐使用 [zig-analyzer](https://github.com/jinzhongjia/zig-analyzer)（官网：[zig-analyzer.dev](https://zig-analyzer.dev)）作为 Zig 的 LSP 实现。

`zig-analyzer` 是一个基于增量查询引擎构建的 Zig 语言服务器，支持 Zig `0.17.0` / `0.17.1`（与本教程当前版本保持一致），主要特性包括：

- **编译器级诊断**：错误诊断完全来自 Zig 编译器本身——输入时通过进程内 AstGen 实时检查，保存时调用 `zig build` 获取完整项目诊断；若 `build.zig` 中定义了 `check` 步骤，会自动优先使用以加快速度。
- **Comptime 与泛型分析**：对泛型与类型构造函数进行真实 `comptime` 求值，并结合调用处的实际类型分析泛型函数体。
- **构建系统集成**：通过官方构建系统协议解析项目结构，同时为没有 `build.zig` 的文件提供单文件模式。
- **丰富的编辑与重构能力**：支持跳转定义 / 声明 / 类型定义、查找引用、自动导入补全、悬停提示、签名帮助、内联提示、语义高亮、重命名、多种代码操作（如 `var` 改 `const`、补全缺失的 `switch` 分支和结构体字段、整理导入等），以及与 `zig fmt` 一致的格式化。
- **原生 `.zon` 支持**：为 `build.zig.zon`、`zig-analyzer.zon` 等 `.zon` 文件提供高亮、格式化、诊断、大纲、补全，以及在 `build.zig.zon` 中调用 `zig fetch` 获取依赖 hash 的代码操作。
- **可选静态检查**：可按需开启命名风格检查、未使用声明检测与常见 Lint 提示。

### 安装 zig-analyzer

macOS / Linux（Homebrew）、Windows（Scoop）和 Arch Linux（AUR）可直接通过包管理器安装（默认安装推荐的 `ReleaseSafe` 构建）：

::: code-group

```sh [Homebrew]
brew install jinzhongjia/tap/zig-analyzer
```

```powershell [Scoop]
scoop bucket add jin https://github.com/jinzhongjia/scoop-bucket
scoop install jin/zig-analyzer
```

```sh [AUR]
yay -S zig-analyzer-bin
```

:::

也可以从 [Releases 页面](https://github.com/jinzhongjia/zig-analyzer/releases) 手动下载对应平台的预编译包（推荐使用保留安全检查和堆栈信息的 `ReleaseSafe` 版本）并加入 `PATH`，或直接通过下文介绍的 VS Code、Zed、Neovim、Vim、Emacs 插件内置命令安装。

::: tip 🅿️ 提示

- 请勿在同一编辑器中同时启用 `zig-analyzer` 与 `zls`，两者都会提供诊断与格式化，并行运行容易产生冲突。
- 团队共享的项目级配置可写入项目根目录的 `zig-analyzer.zon` 文件中。
- Helix、Kate、JetBrains IDE 等更多编辑器的配置方式，请参考 [zig-analyzer 编辑器配置文档](https://github.com/jinzhongjia/zig-analyzer/blob/main/docs/editors.md)。

:::

## VS Code

官网地址：[https://code.visualstudio.com/](https://code.visualstudio.com/)

> Visual Studio Code 是一款由微软开发且跨平台的免费源代码编辑器。该软件通过扩展支持语法高亮、代码自动补全、代码重构等功能，并内置了命令行工具和 Git 版本控制系统。用户可以更改主题和键盘快捷方式实现个性化设置，也可以通过内置的扩展程序商店安装其他扩展以拓展软件功能。

作为目前最轻量且生态最丰富的编辑器之一，由微软出品。推荐使用 [`zig-analyzer`](https://marketplace.visualstudio.com/items?itemName=jinzhongjia.zig-analyzer) 扩展（也已上架 [Open VSX](https://open-vsx.org/extension/jinzhongjia/zig-analyzer)，适用于 VSCodium、Cursor 等编辑器）。安装扩展后，在命令面板运行 **zig-analyzer: Install Server** 即可自动下载并启用语言服务器（或直接使用 `PATH` 中的 `zig-analyzer`）。

::: info 🅿️ 提示
使用 `zig-analyzer` 扩展时无需再安装官方 [`Zig Language`](https://marketplace.visualstudio.com/items?itemName=ziglang.vscode-zig) 扩展；若两者同时启用，会并行启动 ZLS 与 `zig-analyzer` 并导致诊断与格式化冲突。如仍需使用 ZLS，则可改用官方 `Zig Language` 扩展。
:::

![vscode-zig](/picture/basic/vscode-zig.png){data-zoomable}

## Zed

官网地址：[`https://zed.dev/`](https://zed.dev/)

> ZED 是一款新一代代码编辑器，旨在通过 AI 提升开发效率。

这款近年来备受关注的编辑器使用 Rust 编写，拥有不错的颜值和插件系统。它还引入了 Zed AI 体系，可以接入各种 AI 模型，提供更高效的编码体验。

Zig 与语言服务器扩展安装方式：在主界面按下 `Ctrl + Shift + P`（macOS 为 `Cmd + Shift + P`），在弹出的命令栏中输入 `extension`，选择 `zed: extensions`，搜索并同时安装 `Zig`（提供语法高亮与文件类型）和 `zig-analyzer`（负责启动并可自动下载语言服务器）两个扩展。

由于 `Zig` 扩展默认会启动 ZLS，建议在 Zed 的 `settings.json` 中启用 `zig-analyzer` 并关闭 ZLS：

```json
{
  "languages": {
    "Zig": {
      "language_servers": ["zig-analyzer", "!zls", "..."],
      "semantic_tokens": "combined"
    }
  },
  "lsp": {
    "zig-analyzer": {
      "settings": {
        "semantic_tokens": { "mode": "partial" }
      }
    }
  }
}
```

![zed-zig](/picture/basic/zed-zig.png){data-zoomable}

## Vim / Neovim

Vim：[https://github.com/vim/vim](https://github.com/vim/vim)

Neovim：[https://github.com/neovim/neovim](https://github.com/neovim/neovim)

历史悠久的编辑器，被誉为“编辑器之神”。

推荐安装由官方维护的 [zig.vim](https://github.com/ziglang/zig.vim) 插件，它提供了基础的语法解析功能。

::: details zig.vim 配置小细节

建议关闭 vim / neovim 保存时自动格式化的功能（默认开启）：

```sh
# for vim
let g:zig_fmt_autosave = 0

# for neovim lua
vim.g.zig_fmt_autosave = false
```

:::

- **Neovim（0.12+，内置 LSP）**：推荐使用 [zig-analyzer.nvim](https://github.com/jinzhongjia/zig-analyzer.nvim) 插件，它会自动通过 `vim.lsp.config` 注册 `zig-analyzer`，并提供 `:ZigAnalyzer install` 安装服务以及查看服务器状态、模块图等命令。不安装插件时，也可直接在配置中使用 `vim.lsp.config` 启用 `zig-analyzer`（详见 [zig-analyzer 编辑器配置文档](https://github.com/jinzhongjia/zig-analyzer/blob/main/docs/editors.md#neovim)）。如果希望使用 ZLS 并可视化管理 `build.zig.zon` 文件，也可以选择 [zig-lamp](https://github.com/jinzhongjia/zig-lamp) 插件。
- **Vim**：推荐使用 [zig-analyzer.vim](https://github.com/jinzhongjia/zig-analyzer.vim) 插件，支持搭配 `yegappan/lsp`（Vim 9）或 `vim-lsp` 使用，并支持通过 `:ZigAnalyzer install` 安装服务。
- **`coc.nvim`**：可在 `coc-settings.json` 中直接配置 `zig-analyzer`（参见 [coc.nvim 配置说明](https://github.com/jinzhongjia/zig-analyzer/blob/main/docs/editors.md#cocnvim)）；如果希望使用 ZLS，则可选择 [**coc-zig**](https://github.com/UltiRequiem/coc-zig) 插件。

:::: details zig-analyzer.nvim 快速配置示例

::: code-group

```lua [vim.pack]
vim.pack.add({ "https://github.com/jinzhongjia/zig-analyzer.nvim" })
require("zig-analyzer").setup()
```

```lua [lazy.nvim]
{
  "jinzhongjia/zig-analyzer.nvim",
  ft = "zig",
  opts = {},
}
```

:::

::::

![nvim-zig](/picture/basic/nvim-zig.png)

## Emacs

如果说 Vim 是“编辑器之神”，那么 Emacs 就是“神的编辑器”。

Zig 官方维护了 Emacs 的 [zig-mode](https://github.com/ziglang/zig-mode) 插件，参照其说明页面配置即可。

推荐使用 Emacs 内置的 [eglot](https://www.gnu.org/software/emacs/manual/html_mono/eglot.html)（Emacs 29.1+ 内置）作为 LSP 客户端，并搭配 [zig-analyzer.el](https://github.com/jinzhongjia/zig-analyzer.el) 使用。它会自动将 `zig-analyzer` 注册到 Eglot（覆盖默认的 ZLS 配置），同时支持 `zig-mode` 与 `zig-ts-mode`（Emacs 30.1+），并可通过 `M-x zig-analyzer-install-server` 下载校验后的服务端程序。

![emacs-zig](/picture/basic/emacs-zig.png){data-zoomable}

## VS

官网地址：[https://visualstudio.microsoft.com/](https://visualstudio.microsoft.com/)

> Microsoft Visual Studio 是微软公司的开发工具包系列产品。VS 是一个基本完整的开发工具集，它包括了整个软件生命周期中所需要的大部分工具，如 UML 工具、代码管控工具、集成开发环境等等。

Windows 上最强大的 IDE 之一，可以通过第三方插件 [ZigVS](https://marketplace.visualstudio.com/items?itemName=LuckystarStudio.ZigVS) 提供 Zig 支持。

## CLion

> CLion 是一款专为开发 C 及 C++ 所设计的跨平台 IDE。它是以 IntelliJ 为基础设计的，包含了许多智能功能来提高开发人员的生产力。CLion 帮助开发人员使用智能编辑器来提高代码质量、自动代码重构并且深度整合 CMake 编译系统，从而提高开发人员的工作效率。

CLion 最初是为 C/C++ 开发设计的 IDE，但通过安装插件，现在也可以作为强大的 Zig IDE 使用。

目前插件市场有两个活跃的 Zig 插件（均为第三方作者维护）：[ZigBrains](https://plugins.jetbrains.com/plugin/22456-zigbrains) 和 [Zig Support](https://plugins.jetbrains.com/plugin/18062-zig-support)。两者均支持 Zig 的 `latest release` 版本。

如果希望在 CLion 或其他 JetBrains IDE 中使用 `zig-analyzer`，可通过 [LSP4IJ](https://plugins.jetbrains.com/plugin/23257-lsp4ij) 插件进行配置（详见 [JetBrains IDEs 配置说明](https://github.com/jinzhongjia/zig-analyzer/blob/main/docs/editors.md#jetbrains-ides-lsp4ij)）。注意不要在同一项目上同时启用 ZigBrains（其内置启动 ZLS）与 `zig-analyzer`。

## Sublime Text

经典的编辑器，其 Zig 插件 [sublime-zig-language](https://github.com/ziglang/sublime-zig-language) 由官方维护，安装即可使用。

::: danger ⛔ 危险
值得注意的是，该插件已超过两年未获更新，可能无法支持最新的 Zig 功能。
:::

如需配合 `zig-analyzer` 使用，可从 Package Control 安装 [LSP](https://packagecontrol.io/packages/LSP) 插件并按 [Sublime Text 配置说明](https://github.com/jinzhongjia/zig-analyzer/blob/main/docs/editors.md#sublime-text) 添加服务配置。

## zls 体验优化

如果你选择使用 [zls](https://github.com/zigtools/zls) 作为语言服务器，可以通过以下配置开启保存时自动检查代码的功能（该功能在 zls 中默认关闭；若使用 `zig-analyzer`，保存时已默认运行 `zig build` 并在存在 `check` 步骤时自动优先使用，无需额外配置）。

只需在 zls 的配置文件（可通过 `zls --show-config-path` 命令找到路径）中加入以下内容即可开启：

```json
{
  "enable_build_on_save": true,
  "build_on_save_step": "check"
}
```

同时，对应项目的 `build.zig` 也需要进行如下调整：

```zig
const exe_check = b.addExecutable(.{
    .name = "foo",
    .root_module = b.createModule(.{
        .root_source_file = b.path("src/main.zig"),
        .target = target,
        .optimize = optimize,
    }),
});

const check = b.step("check", "Check if foo compiles");
check.dependOn(&exe_check.step);
```

这意味着编译器在编译时会添加 `-fno-emit-bin` 标志，Zig 将只分析代码而不会调用 LLVM 后端，因此不会生成任何可执行文件。

需要注意的是，zls 的此项设置是全局性的。这意味着你需要为所有希望使用此功能的项目添加上述 `build.zig` 配置，否则诊断功能将无法在这些项目中生效。

更多资料：

- [Improving Your Zig Language Server Experience](https://kristoff.it/blog/improving-your-zls-experience/)
- [Local ZLS config per project](https://github.com/zigtools/zls/issues/1687) （了解如何为单个项目配置 zls）
