
# Git & GitHub Commands

## Git Setup

Run these commands in Git Bash, CMD, PowerShell, or the VS Code terminal.

```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "you@gmail.com"
git config --list
```

## Initialize and Push a New Repository

Run inside your project folder.

```bash
git init
git add .
git commit -m "Initial project commit"
git branch -M main
git remote add origin https://github.com/gnigusie/training.git
git push -u origin main
```

## Clone an Existing Repository

```bash
git clone <repo-URL>
cd <repo-name>
git status
```

## Branch Management

```bash
git switch -c <new-branch>
git branch
git switch <branch>
git switch main
git branch -d <branch>
```

## Track and Commit Changes

```bash
git status
git diff
git diff --stat
git add .
git commit -m "Add login module"
```

## Push Changes to GitHub

```bash
git push -u origin <branch>
git push
```

## Fetch and Pull Changes

```bash
git fetch origin
git pull origin main
```

## Compare Changes

```bash
git diff origin/main --stat
git --no-pager show --stat
```

## Recommended Collaboration Workflow

```text
Clone Repository
      ↓
Create Feature Branch
      ↓
Develop Your Module
      ↓
Stage and Commit Changes
      ↓
Push Branch to GitHub
      ↓
Create Pull Request
      ↓
Code Review
      ↓
Merge into Main
```

**Important:** Work on your own feature branch. Do not push directly to `main`. Submit your work through a Pull Request.
