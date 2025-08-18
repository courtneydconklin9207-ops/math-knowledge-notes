#!/bin/bash

# Novel-OS Claude Code Setup Script
# This script installs Novel-OS commands for Claude Code

# Check for Windows environment
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" || "$OS" == "Windows_NT" ]]; then
    echo "⚠️  Windows detected!"
    echo ""
    echo "For Windows users, please use the Windows batch file instead:"
    echo "  setup-claude-code.bat"
    echo ""
    echo "The batch file provides the same functionality but is optimized for Windows."
    echo "You can find setup-claude-code.bat in the same directory as this script."
    echo ""
    exit 1
fi

set -e  # Exit on error

echo "📚 Novel-OS Claude Code Setup"
echo "============================="
echo ""

# Check if Novel-OS base installation is present
if [ ! -d "$HOME/.novel-os/instructions" ] || [ ! -d "$HOME/.novel-os/standards" ]; then
    echo "⚠️  Novel-OS base installation not found!"
    echo ""
    echo "Please install the Novel-OS base installation first:"
    echo ""
    echo "Option 1 - Automatic installation:"
    echo "  curl -sSL https://raw.githubusercontent.com/forsonny/book-os/main/setup.sh | bash"
    echo ""
    echo "Option 2 - Manual installation:"
    echo "  Follow instructions in the Novel-OS README"
    echo ""
    exit 1
fi

# Base URL for raw GitHub content
BASE_URL="https://raw.githubusercontent.com/forsonny/book-os/main/"

# Create directories
echo "📁 Creating directories..."
mkdir -p "$HOME/.claude/commands"
mkdir -p "$HOME/.claude/agents"

# Download command files for Claude Code
echo ""
echo "📥 Downloading Claude Code command files to ~/.claude/commands/"

# Commands
for cmd in plan-novel create-outline write-scenes analyze-manuscript; do
    if [ -f "$HOME/.claude/commands/${cmd}.md" ]; then
        echo "  ⚠️  ~/.claude/commands/${cmd}.md already exists - skipping"
    else
        curl -s -o "$HOME/.claude/commands/${cmd}.md" "${BASE_URL}/commands/${cmd}.md"
        echo "  ✓ ~/.claude/commands/${cmd}.md"
    fi
done

# Download Claude Code agents
echo ""
echo "📥 Downloading Claude Code subagents to ~/.claude/agents/"

# List of agent files to download
agents=("prose-reviewer" "context-researcher" "writing-workflow" "manuscript-creator" "date-checker" "continuity-checker")

for agent in "${agents[@]}"; do
    if [ -f "$HOME/.claude/agents/${agent}.md" ]; then
        echo "  ⚠️  ~/.claude/agents/${agent}.md already exists - skipping"
    else
        curl -s -o "$HOME/.claude/agents/${agent}.md" "${BASE_URL}/claude-code/agents/${agent}.md"
        echo "  ✓ ~/.claude/agents/${agent}.md"
    fi
done

echo ""
echo "✅ Novel-OS Claude Code installation complete!"
echo ""
echo "📍 Files installed to:"
echo "   ~/.claude/commands/        - Claude Code novel writing commands"
echo "   ~/.claude/agents/          - Claude Code specialized writing subagents"
echo ""
echo "Next steps:"
echo ""
echo "Start a new novel project with:"
echo "  /plan-novel"
echo ""
echo "Add Novel-OS to an existing manuscript with:"
echo "  /analyze-manuscript"
echo ""
echo "Create a story outline with:"
echo "  /create-outline (or simply ask 'what's next?')"
echo ""
echo "Write scenes and chapters with:"
echo "  /write-scenes"
echo ""
echo "Happy novel writing with AI assistance! 📚✨"
echo ""
