# How to Fix GitHub Push Protection Error

GitHub detected secrets in your commit history. You need to either:

## Option 1: Amend the Last Commit (Recommended)

1. Stage the changes:
```bash
git add -A
```

2. Amend the last commit to remove secrets:
```bash
git commit --amend -m "Initial commit: Portfolio backend API with Firebase and Brevo integration"
```

3. Force push:
```bash
git push -u origin main --force
```

## Option 2: Delete and Re-create the Repository

1. Delete the repository on GitHub
2. Re-create it empty
3. Push again:
```bash
git push -u origin main
```

## Option 3: Allow the Secret (NOT RECOMMENDED)

Visit the URL from the error and allow GitHub to push with the secret (NOT SECURE):
- https://github.com/Thanush2412/kavya-portfolio-backend/security/secret-scanning/unblock-secret/34eC8HLHKT4R

## Status

All API keys have been removed from:
- ✅ `env.example` - Now uses placeholder values
- ✅ `setup-env.js` - Now uses placeholder values  
- ✅ `emailService.js` - Reads from environment only
- ✅ `server.js` - Reads from environment only
- ✅ All other files - Safe to push

## After Fixing

Once you push successfully, users will need to:
1. Copy `env.example` to `.env`
2. Add their own API keys
3. Run the server

No secrets will be in the repository!

