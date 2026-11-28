# Student Group Guide

## Your task

Your group has been assigned one independent React module. Your job is to improve the interface and interactions in that module, then submit your work through a GitHub Pull Request.

## Before you start

```bash
git switch main
git pull origin main
git switch -c feature/your-module-name
npm install
npm run dev
```

Use the branch name agreed with your adviser.

## Work rules

1. Work only in your assigned file under `src/modules/`.
2. Do not edit `src/App.jsx` or another group's module.
3. Do not import or depend on another module.
4. Keep the interface responsive and accessible.
5. Use sample data; no database is required.
6. Test your module before pushing.

## Submit your work

```bash
git add src/modules/YOUR-MODULE.jsx
git commit -m "Improve YOUR MODULE interface"
git push -u origin feature/your-module-name
```

Open a Pull Request into `main`. In the description, explain what you changed and how the adviser can test it.

## Remember

A Pull Request is not just a way to upload code. It is an opportunity for another developer to understand your work, review it and give useful feedback.
