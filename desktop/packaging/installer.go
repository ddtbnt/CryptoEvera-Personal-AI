//go:build windows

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
	fmt.Println("CryptoEvera Personal AI 0.4.0 — Desktop Intelligence trial")
	local := os.Getenv("LOCALAPPDATA")
	if local == "" {
		home, _ := os.UserHomeDir()
		local = filepath.Join(home, "AppData", "Local")
	}
	dest := filepath.Join(local, "CryptoEveraPersonalAI")
	fmt.Println("Dang cai dat vao:", dest)
	if err := extract(dest); err != nil {
		fmt.Println("Cai dat that bai:", err)
		fmt.Scanln()
		os.Exit(1)
	}
	exe := filepath.Join(dest, "CryptoEvera Personal AI.exe")
	desktop := filepath.Join(os.Getenv("USERPROFILE"), "Desktop")
	shortcut(filepath.Join(desktop, "CryptoEvera Personal AI.lnk"), exe)
	start := filepath.Join(os.Getenv("APPDATA"), "Microsoft", "Windows", "Start Menu", "Programs", "CryptoEvera Personal AI")
	os.MkdirAll(start, 0755)
	shortcut(filepath.Join(start, "CryptoEvera Personal AI.lnk"), exe)
	uninstall := "@echo off\r\ntaskkill /IM \"CryptoEvera Personal AI.exe\" /F 2>nul\r\nrmdir /s /q \"" + dest + "\"\r\ndel \"%USERPROFILE%\\Desktop\\CryptoEvera Personal AI.lnk\" 2>nul\r\n"
	os.WriteFile(filepath.Join(dest, "Uninstall.bat"), []byte(uninstall), 0644)
	fmt.Println("Cai dat hoan tat. Dang mo ung dung...")
	cmd := exec.Command(exe)
	cmd.Dir = dest
	if err := cmd.Start(); err != nil {
		fmt.Println("Khong mo duoc ung dung:", err)
		fmt.Scanln()
	}
}

func extract(dest string) error {
	r, err := zip.NewReader(bytes.NewReader(payload), int64(len(payload)))
	if err != nil {
		return err
	}
	for _, f := range r.File {
		target := filepath.Join(dest, f.Name)
		if !strings.HasPrefix(target, filepath.Clean(dest)+string(os.PathSeparator)) {
			return fmt.Errorf("duong dan khong an toan: %s", f.Name)
		}
		if f.FileInfo().IsDir() {
			os.MkdirAll(target, 0755)
			continue
		}
		os.MkdirAll(filepath.Dir(target), 0755)
		rc, err := f.Open()
		if err != nil {
			return err
		}
		out, err := os.OpenFile(target, os.O_CREATE|os.O_TRUNC|os.O_WRONLY, 0644)
		if err != nil {
			rc.Close()
			return err
		}
		_, err = io.Copy(out, rc)
		out.Close()
		rc.Close()
		if err != nil {
			return err
		}
	}
	return nil
}

func shortcut(link, exe string) {
	script := fmt.Sprintf("$s=(New-Object -ComObject WScript.Shell).CreateShortcut('%s');$s.TargetPath='%s';$s.WorkingDirectory='%s';$s.Save()",
		strings.ReplaceAll(link, "'", "''"), strings.ReplaceAll(exe, "'", "''"), strings.ReplaceAll(filepath.Dir(exe), "'", "''"))
	exec.Command("powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", script).Run()
}
