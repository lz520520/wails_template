package variable

import (
    "testing"
    "tools/internal/db/db_model"
)

func TestTrans(t *testing.T) {

    t.Log(TransToOptions(db_model.GetModuleDBFromName("summary_cache")))
}