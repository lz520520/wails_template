package mylog

import (
	"testing"
)

func TestServerLogger(t *testing.T) {
	ServerCommonLogger.Info().
		Msg("开始登录...")
	ServerCommonLogger.Info().
		Msg("开始登录...")
}
