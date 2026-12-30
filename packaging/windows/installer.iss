; CryptoEvera Personal AI — Phase 1 prototype installer (unsigned)
#define AppName "CryptoEvera Personal AI"
#define AppVersion "0.1.0-phase1"
[Setup]
AppId={{CEPA-PHASE1-PROTOTYPE}
AppName={#AppName}
AppVersion={#AppVersion}
DefaultDirName={autopf}\CryptoEvera Personal AI
DefaultGroupName=CryptoEvera Personal AI
OutputDir=..\..\dist
OutputBaseFilename=CryptoEvera-Personal-AI-Setup-{#AppVersion}-win-x64
Compression=lzma2
SolidCompression=yes
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
PrivilegesRequired=lowest
WizardStyle=modern
UninstallDisplayName={#AppName} (Phase 1 prototype)
[Files]
Source: "..\..\dist\CryptoEveraPersonalAI.exe"; DestDir: "{app}"; Flags: ignoreversion
[Icons]
Name: "{group}\CryptoEvera Personal AI"; Filename: "{app}\CryptoEveraPersonalAI.exe"
Name: "{autodesktop}\CryptoEvera Personal AI"; Filename: "{app}\CryptoEveraPersonalAI.exe"; Tasks: desktopicon
[Tasks]
Name: "desktopicon"; Description: "Tạo biểu tượng trên Desktop"; GroupDescription: "Biểu tượng:"
[Run]
Filename: "{app}\CryptoEveraPersonalAI.exe"; Description: "Chạy CryptoEvera Personal AI"; Flags: nowait postinstall skipifsilent
