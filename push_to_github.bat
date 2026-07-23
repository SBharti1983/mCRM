@echo off
echo ========================================================
echo Pushing Zenexa mCRM to GitHub: SBharti1983/mCRM.git
echo ========================================================
cd /d "c:\Users\sikan\OneDrive\Desktop\mCRM"

git init
git add .
git commit -m "Zenexa mCRM - Luxury Real Estate CRM with AI Copilot"
git remote add origin https://github.com/SBharti1983/mCRM.git
git remote set-url origin https://github.com/SBharti1983/mCRM.git
git branch -M main
git push -u origin main --force

echo ========================================================
echo Push complete! Press any key to exit.
echo ========================================================
pause
