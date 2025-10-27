# Fix GitHub Secrets in Commit History

The old commit `06b145da` contains the hardcoded API key. You have 3 options:

## Option 1: Start Completely Fresh (EASIEST) ⭐

1. Delete the local git history:
```bash
cd backend
rm -rf .git
```

2. Start fresh:
```bash
git init
git add .
git commit -m "Initial commit: Portfolio backend API with Firebase and Brevo integration"
git branch -M main
git remote add origin https://github.com/Thanush2412/kavya-portfolio-backend.git
git push -u origin main --force
```

## Option 2: Reset to Before Bad Commit

```bash
cd backend
git reset --soft HEAD~1
git add -A
git commit -m "Initial commit: Portfolio backend API"
git push -u origin main --force
```

## Option 3: Use BFG Repo Cleaner (Advanced)

If you need to keep history but remove secrets:
```bash
# Install BFG
wget https://repo1.maven.org/maven2/com/madgag/bfg/1.14.0/bfg-1.14.0.jar
java -jar bfg.jar --delete-files env.example setup-env.js server.js README.md src/services/emailService.js
```

## Current Status

✅ All files now use environment variables
✅ No hardcoded secrets in current code
❌ Old commit still has the secret in history

The easiest solution is Option 1 - delete .git and start fresh!

