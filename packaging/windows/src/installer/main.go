// Installer (unsigned, Phase 1 prototype): extracts embedded payload to
// %LOCALAPPDATA%\CryptoEveraPersonalAI, creates shortcuts + uninstaller.
package main

import (
	"archive/zip"
	"bytes"
	_ "embed"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
)

//go:embed payload.zip
var payload []byte

func main() {
	home, _ := os.UserHomeDir()
	target := filepath.Join(home, "AppData", "Local", "CryptoEveraPersonalAI")
	if v := os.Getenv("LOCALAPPDATA"); v != "" {
		target = filepath.Join(v, "CryptoEveraPersonalAI")
	}
	fmt.Println("CryptoEvera Personal AI — Phase 1 prototype (unsigned)")
	fmt.Println("Cài vào:", target)
	r, err := zip.NewReader(bytes.NewReader(payload), int64(len(payload)))
	if err != nil { fatal(err) }
	for _, f := range r.File {
		dest := filepath.Join(target, filepath.FromSlash(f.Name))
		if !strings.HasPrefix(dest, target) { continue }
		if f.FileInfo().IsDir() { os.MkdirAll(dest, 0755); continue }
		os.MkdirAll(filepath.Dir(dest), 0755)
		rc, err := f.Open(); if err != nil { fatal(err) }
		out, err := os.Create(dest); if err != nil { fatal(err) }
		io.Copy(out, rc); out.Close(); rc.Close()
	}
	// Uninstaller + shortcuts via PowerShell (per-user, no admin).
	uninstall := "@echo off\r\nrmdir /s /q \"" + target + "\"\r\ndel \"%USERPROFILE%\\Desktop\\CryptoEvera Personal AI.lnk\" 2>nul\r\necho Da go cai dat.\r\npause\r\n"
	os.WriteFile(filepath.Join(target, "Uninstall.bat"), []byte(uninstall), 0644)
	exe := filepath.Join(target, "CryptoEveraPersonalAI.exe")
	ps := fmt.Sprintf(`$s=(New-Object -ComObject WScript.Shell).CreateShortcut("$env:USERPROFILE\Desktop\CryptoEvera Personal AI.lnk");$s.TargetPath='%s';$s.WorkingDirectory='%s';$s.Save()`, exe, target)
	exec.Command("powershell", "-NoProfile", "-Command", ps).Run()
	fmt.Println("Cài xong. Mở biểu tượng CryptoEvera Personal AI trên Desktop.")
	fmt.Print("Nhấn Enter để chạy ngay, Ctrl+C để thoát... ")
	var line string; fmt.Scanln(&line)
	exec.Command(exe).Start()
}
func fatal(err error) { fmt.Println("Lỗi:", err); os.Exit(1) }
