Unicode True
RequestExecutionLevel user
Name "CryptoEvera Personal AI"
OutFile "dist\CryptoEvera-Personal-AI-Setup-0.3.0-win-x64.exe"
InstallDir "$LOCALAPPDATA\CryptoEveraPersonalAI"
SetCompress off
Page directory
Page instfiles
Section "Install"
  SetOutPath "$INSTDIR"
  File "dist\payload.partaa"
  File "dist\payload.partab"
  File "dist\payload.partac"
  File "dist\payload.partad"
  File "dist\payload.partae"
  File "dist\payload.partaf"
  File "dist\payload.partag"
  File "dist\payload.partah"
  DetailPrint "Dang giai nen ung dung..."
  nsExec::ExecToLog 'cmd /c copy /b "$INSTDIR\payload.partaa"+"$INSTDIR\payload.partab"+"$INSTDIR\payload.partac"+"$INSTDIR\payload.partad"+"$INSTDIR\payload.partae"+"$INSTDIR\payload.partaf"+"$INSTDIR\payload.partag"+"$INSTDIR\payload.partah" "$INSTDIR\payload.zip"'
  Pop $0
  Delete "$INSTDIR\payload.part*"
  nsExec::ExecToLog 'powershell -NoProfile -ExecutionPolicy Bypass -Command "Expand-Archive -LiteralPath \"$INSTDIR\payload.zip\" -DestinationPath \"$INSTDIR\" -Force"'
  Pop $0
  Delete "$INSTDIR\payload.zip"
  CreateShortcut "$DESKTOP\CryptoEvera Personal AI.lnk" "$INSTDIR\CryptoEvera Personal AI.exe"
  CreateDirectory "$SMPROGRAMS\CryptoEvera Personal AI"
  CreateShortcut "$SMPROGRAMS\CryptoEvera Personal AI\CryptoEvera Personal AI.lnk" "$INSTDIR\CryptoEvera Personal AI.exe"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\CryptoEveraPersonalAI" "DisplayName" "CryptoEvera Personal AI"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\CryptoEveraPersonalAI" "UninstallString" "$INSTDIR\Uninstall.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\CryptoEveraPersonalAI" "DisplayVersion" "0.3.0"
SectionEnd
Section "Uninstall"
  Delete "$DESKTOP\CryptoEvera Personal AI.lnk"
  RMDir /r "$SMPROGRAMS\CryptoEvera Personal AI"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\CryptoEveraPersonalAI"
SectionEnd
