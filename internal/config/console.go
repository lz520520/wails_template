package config

import (
	"gopkg.in/yaml.v3"
	"path/filepath"
	"tools/internal/utils/file2"
)

var (
	defaultConsoleConfig = ConsoleConfig{
		Ws:       false,
		LogLevel: "info",
		APIMode:  false,
		TLSMode:  true,
	}
	ConsoleConfigInst = &defaultConsoleConfig
)

type ConsoleConfig struct {
	Ws       bool   `yaml:"ws"`
	LogLevel string `yaml:"log_level"`
	TLSMode  bool   `yaml:"tls_mode"`
	APIMode  bool   `yaml:"api_mode"`
}

func GetConsoleConfig() *ConsoleConfig {
	conPath := filepath.Join(CurrentPath, "conf/console.yml")
	b, err := file2.ReadFileBytes(conPath)
	if err != nil {
		b, err = yaml.Marshal(&defaultConsoleConfig)
		file2.WriteFile(conPath, b)
		return &defaultConsoleConfig
	}

	conf := &ConsoleConfig{}
	err = yaml.Unmarshal(b, conf)
	if err != nil {
		b, err = yaml.Marshal(&defaultConsoleConfig)
		file2.WriteFile(conPath, b)
		return &defaultConsoleConfig
	}
	return conf
}

func init() {
	ConsoleConfigInst = GetConsoleConfig()
}
