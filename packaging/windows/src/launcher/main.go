// Launcher: starts the bundled local server and opens the UI in the browser.
package main

import (
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"time"
)

func main() {
	dir, _ := os.Executable()
	base := filepath.Dir(dir)
	ws := filepath.Join(base, "sample-workspace")
	if len(os.Args) > 1 {
		ws = os.Args[1]
	}
	cmd := exec.Command(filepath.Join(base, "python", "pythonw.exe"),
		filepath.Join(base, "app", "server.py"), "serve", ws, "8765")
	cmd.Dir = filepath.Join(base, "app")
	if err := cmd.Start(); err != nil {
		fmt.Println("Không khởi động được:", err)
		os.Exit(1)
	}
	time.Sleep(1200 * time.Millisecond)
	url := "http://127.0.0.1:8765/"
	switch runtime.GOOS {
	case "windows":
		exec.Command("rundll32", "url.dll,FileProtocolHandler", url).Start()
	case "darwin":
		exec.Command("open", url).Start()
	default:
		exec.Command("xdg-open", url).Start()
	}
	cmd.Wait()
}
