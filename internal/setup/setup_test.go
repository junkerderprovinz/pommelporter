package setup

import (
	"encoding/json"
	"reflect"
	"testing"
)

func TestChoicesRunOnlyWhereTheyApply(t *testing.T) {
	app := App{Choices: []Choice{
		{ID: "folders", Platforms: []string{"windows", "linux"}, Do: []string{"--file-manager", "on"}, Undo: []string{"--file-manager", "off"}},
		{ID: "mac", Platforms: []string{"darwin"}, Do: []string{"--mac"}, Undo: []string{"--no-mac"}},
		{ID: "notes", Do: []string{"--notes"}},
	}}
	if got := app.Ticked("windows", Options{}); got != nil {
		t.Fatalf("nothing ticked, got %v", got)
	}
	ticked := Options{Choices: map[string]bool{"folders": true, "mac": true, "notes": true}}
	if got, want := app.Ticked("windows", ticked), [][]string{{"--file-manager", "on"}, {"--notes"}}; !reflect.DeepEqual(got, want) {
		t.Fatalf("ticked %v", got)
	}
	if got, want := app.Undos("linux"), [][]string{{"--file-manager", "off"}}; !reflect.DeepEqual(got, want) {
		t.Fatalf("undos %v", got)
	}
	if got := len(app.ChoicesOn("windows")); got != 2 {
		t.Fatalf("%d choices on Windows", got)
	}
}

func TestChoicesOnByDefaultAreTickedWhereTheyApply(t *testing.T) {
	app := App{Choices: []Choice{
		{ID: "autostart", Default: true},
		{ID: "folders"},
		{ID: "mac", Platforms: []string{"darwin"}, Default: true},
	}}
	if got, want := app.DefaultChoices("windows"), map[string]bool{"autostart": true}; !reflect.DeepEqual(got, want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	if got := (App{Choices: []Choice{{ID: "folders"}}}).DefaultChoices("linux"); got != nil {
		t.Fatalf("none on by default, got %v", got)
	}
}

func TestAChoiceGivesTheWindowItsWords(t *testing.T) {
	c := Choice{ID: "driver", Label: map[string]string{"en": "Driver"}, Admin: true, Hint: map[string]string{"en": "A driver."}, Failed: map[string]string{"en": "No driver."}}
	b, err := json.Marshal(c)
	if err != nil {
		t.Fatal(err)
	}
	if want := `{"id":"driver","label":{"en":"Driver"},"hint":{"en":"A driver."},"failed":{"en":"No driver."}}`; string(b) != want {
		t.Errorf("got %s, want %s", b, want)
	}
	b, _ = json.Marshal(Choice{ID: "folders"})
	if want := `{"id":"folders","label":null}`; string(b) != want {
		t.Errorf("got %s, want %s", b, want)
	}
}
