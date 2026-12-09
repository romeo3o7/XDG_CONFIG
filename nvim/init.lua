vim.g.mapleader = ";"
vim.opt.clipboard = "unnamedplus"
vim.opt.termguicolors = true
vim.opt.virtualedit = "onemore"
vim.opt.number = true
vim.opt.relativenumber = false
-- Indentation Behavior
vim.opt.autoindent = true     -- Matches the indent of the previous line
vim.opt.smartindent = true    -- Auto-indents inside functions, if blocks, etc.
-- Use Real Tabs (Not Spaces)
vim.opt.expandtab = false     -- Keeps tabs as tabs (set to true if you change your mind to spaces)
vim.opt.tabstop = 4           -- A tab counts for 4 spaces visually
vim.opt.shiftwidth = 4        -- Each step of auto-indentation is 4 spaces wide

vim.pack.add({
    { src = "https://github.com/lewis6991/gitsigns.nvim", name = "gitsigns" },
    { src = "https://github.com/nvim-tree/nvim-web-devicons", name = "nvim-web-devicons" },
	{ src = "https://github.com/echasnovski/mini.files", name = "mini.files" },
})

require("mini.files").setup()
require("gitsigns").setup()
vim.cmd.colorscheme("slate")

-- Main editor background for the active window
vim.api.nvim_set_hl(0, "Normal", { bg = "#000000" })
-- Background for inactive split windows
vim.api.nvim_set_hl(0, "NormalNC", { bg = "#000000" })
-- Empty area below the end of the file (the '~' lines)
vim.api.nvim_set_hl(0, "EndOfBuffer", { bg = "#000000" })
-- Matching parentheses, brackets, and braces when your cursor touches one
vim.api.nvim_set_hl(0, "MatchParen", { bg = "#333333", fg = "#ffffff", bold = true })
-- Active window status bar at the bottom (dark gray background, light gray text)
vim.api.nvim_set_hl(0, "StatusLine", { bg = "#1c1c1c", fg = "#cccccc" })
-- Inactive split window status bar
vim.api.nvim_set_hl(0, "StatusLineNC", { bg = "#111111", fg = "#666666" })
-- Highlighted text selection in Visual mode (dark slate blue)
vim.api.nvim_set_hl(0, "Visual", { bg = "#264f78" })
-- Error messages at the bottom like "No write since last change" (soft red text)
vim.api.nvim_set_hl(0, "ErrorMsg", { fg = "#ff6b6b", bg = "none", bold = true })
-- Mode indicators at the bottom left (like -- INSERT -- or -- VISUAL --)
vim.api.nvim_set_hl(0, "ModeMsg", { fg = "#98c379", bold = true })
-- All matching search results after pressing Enter (subtle blue-gray background)
vim.api.nvim_set_hl(0, "Search", { bg = "#2c3e50", fg = "#ffffff" })
-- The exact search match your cursor is currently resting on (warm yellow highlight)
vim.api.nvim_set_hl(0, "CurSearch", { bg = "#e5c07b", fg = "#000000", bold = true })
-- Live incremental search match while you are still typing after '/'
vim.api.nvim_set_hl(0, "IncSearch", { bg = "#e5c07b", fg = "#000000", bold = true })
-- ============================================================
-- Clipboard — only explicit yank/cut hits the system clipboard
-- ============================================================
--vim.keymap.set({ "n", "v" }, "y", '"+y')
--vim.keymap.set({ "n", "v" }, "Y", '"+Y')
--vim.keymap.set({ "n", "v" }, "d", '"+d')
--vim.keymap.set({ "n", "v" }, "D", '"+D')
-- ============================================================
-- Core keymaps
-- ============================================================
vim.keymap.set("n", "<leader>e", function() require("mini.files").open() end)
--vim.keymap.set("n", "<leader>e", ":Lexplore %:p:h<CR>")
vim.keymap.set("n", "<leader>w", ":w<CR>")
vim.keymap.set("n", "<leader>q", ":q<CR>")
vim.keymap.set("n", "<leader>cd", ":cd %:p:h<CR>:pwd<CR>")
vim.keymap.set("n", "<leader>rh", ":noh<CR>")
vim.keymap.set('n', '<leader>rs', [[:%s/\s\+$//e<CR>:noh<CR>]],{ silent = true, desc = "remove space" })
vim.keymap.set('n', '<leader>ri', [[:%s/^\s\+//<CR>]], {desc = "remove indentation"})
vim.keymap.set('n', '<Tab>', '>>')
vim.keymap.set('n', '<S-Tab>', '<<')
-- move lines
vim.keymap.set("n", "<A-j>", ":m+<CR>")
vim.keymap.set("n", "<A-k>", ":m-2<CR>")
-- Fast vertical scroll
vim.keymap.set({'n', 'v'}, "<S-j>", "5j")
vim.keymap.set({'n', 'v'}, "<S-k>", "5k")
-- Shift + Right moves to the last letter
vim.keymap.set({'n', 'v'}, '<S-l>', 'e')
-- Shift + Left moves to the first letter
vim.keymap.set({'n', 'v'}, '<S-h>', 'b')
-- replace a word highlighted
vim.keymap.set('v', '<Leader>rw', [["zy:%s/\V\<<C-r>=escape(@z, '/\')<CR>\>//gI<Left><Left><Left>]],
  { desc = 'Replace selection as whole word' })
vim.keymap.set("n", '<A-Tab>', "gt")
vim.keymap.set("n", '<A-S-Tab>', "gT")
vim.keymap.set('n', '<BS>', 'dh')
-- ============================================================
-- testing
-- ============================================================

-- c + backspace to delete a word
vim.keymap.set("i", "<C-BS>", "<C-w>")
vim.keymap.set('n', '<Space>', 'i <Esc>l')

-- Window navigation
vim.keymap.set("n", "<C-h>", "<C-w>h")
vim.keymap.set("n", "<C-j>", "<C-w>j")
vim.keymap.set("n", "<C-k>", "<C-w>k")
vim.keymap.set("n", "<C-l>", "<C-w>l")


-- Terminal escape
vim.keymap.set("t", "<Esc>", [[<C-\><C-n>]])
-- Window resize
--vim.keymap.set("n", "<Up>", ":resize +2<CR>")
--vim.keymap.set("n", "<Down>", ":resize -2<CR>")
--vim.keymap.set("n", "<Left>", ":vertical resize -2<CR>")
--vim.keymap.set("n", "<Right>", ":vertical resize +2<CR>")

-- ============================================================
-- Terminal
-- ============================================================
local term_buf = nil
local term_win = nil

function ToggleTerminal()
  if term_win and vim.api.nvim_win_is_valid(term_win) then
    vim.api.nvim_win_close(term_win, true)
    term_win = nil
  else
    vim.cmd("botright split")
    term_win = vim.api.nvim_get_current_win()
    if term_buf and vim.api.nvim_buf_is_valid(term_buf) then
      vim.api.nvim_win_set_buf(term_win, term_buf)
    else
      vim.cmd("terminal")
      term_buf = vim.api.nvim_get_current_buf()
    end
    vim.cmd("startinsert")
  end
end

vim.keymap.set({'n', 't'}, '<C-/>', '<cmd>lua ToggleTerminal()<CR>', {silent = true})

-- ============================================================
-- clang
-- ============================================================

vim.api.nvim_create_autocmd("FileType", {
  pattern = { "c", "cpp" },
  callback = function(ev)
    vim.lsp.start({
      name = "clangd",
      cmd = { "clangd", "--background-index", "--offset-encoding=utf-8" },
      root_dir = vim.fs.root(ev.buf, { ".git", "compile_commands.json" }),
    })
  end,
})


vim.api.nvim_create_autocmd("LspAttach", {
  callback = function(args)
    local opts = { buffer = args.buf }
    vim.keymap.set("n", "gd", vim.lsp.buf.definition, opts)
    vim.keymap.set("n", "gr", vim.lsp.buf.references, opts)
    vim.keymap.set("n", "<leader>i", vim.lsp.buf.hover, opts)
    vim.keymap.set("n", "<leader>rn", vim.lsp.buf.rename, opts)
    vim.keymap.set("n", "<leader>ca", vim.lsp.buf.code_action, opts)
    vim.keymap.set("n", "<leader>d", vim.diagnostic.open_float, opts)
    vim.keymap.set("n", "<leader>f", function() vim.lsp.buf.format({ async = true }) end, opts)
  end,
})
