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

# Function to detect Agent-OS installation
detect_agent_os() {
    local agent_os_path="$HOME/.agent-os"
    local agent_os_commands="$HOME/.agent-os/commands"
    local agent_os_instructions="$HOME/.agent-os/instructions/core"
    
    # Check if Agent-OS directories exist
    if [ -d "$agent_os_path" ] && [ -d "$agent_os_commands" ] && [ -d "$agent_os_instructions" ]; then
        # Check for key Agent-OS files
        local found_commands=0
        local agent_os_files=("plan-product.md" "create-spec.md" "execute-tasks.md" "analyze-product.md")
        
        for cmd in "${agent_os_files[@]}"; do
            if [ -f "$agent_os_commands/$cmd" ]; then
                found_commands=$((found_commands + 1))
            fi
        done
        
        # Consider Agent-OS installed if at least 2 core commands are found
        if [ "$found_commands" -ge 2 ]; then
            return 0  # Agent-OS detected
        fi
    fi
    
    return 1  # No Agent-OS found
}

# Function to configure CLAUDE.md
configure_claude_md() {
    echo ""
    echo "⚙️  Configuring Claude Code for Novel-OS..."
    
    local claude_config="$HOME/.claude/CLAUDE.md"
    
    # Check if CLAUDE.md already exists
    if [ -f "$claude_config" ]; then
        # Backup existing file
        local backup_file="$claude_config.backup-$(date +%Y%m%d-%H%M%S)"
        cp "$claude_config" "$backup_file"
        echo "  ⚠️  Backed up existing CLAUDE.md to $(basename "$backup_file")"
        
        # Check if it already contains Novel-OS configuration
        if grep -q "Novel-OS.*Creative Writing" "$claude_config" && grep -q "/plan-novel.*novel planning" "$claude_config"; then
            echo "  ✓ CLAUDE.md already contains Novel-OS configuration - skipping"
            return 0
        fi
    fi
    
    # Detect if Agent-OS is installed
    if detect_agent_os; then
        echo "  ℹ️  Agent-OS detected - using combined Novel-OS + Agent-OS template"
        local template_url="${BASE_URL}claude-code/CLAUDE.md.template"
    else
        echo "  ℹ️  No Agent-OS found - using Novel-OS-only template"
        local template_url="${BASE_URL}claude-code/CLAUDE-novel-only.md.template"
    fi
    
    # Download the appropriate CLAUDE.md template
    if curl -s -o "$claude_config" "$template_url"; then
        echo "  ✓ CLAUDE.md configured successfully"
        return 0
    else
        echo "  ❌ Failed to download CLAUDE.md template"
        return 1
    fi
}

# Create directories
echo "📁 Creating directories..."
mkdir -p "$HOME/.claude/commands"
mkdir -p "$HOME/.claude/agents"

# Configure CLAUDE.md for Novel-OS
configure_claude_md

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
echo "   ~/.claude/CLAUDE.md        - Claude Code configuration (Novel-OS + Agent-OS)"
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
