# Font fixtures (Vietnamese subset)

These files are byte-for-byte copies of the Google Fonts releases, used so the
renderer produces identical typography on a runner with no network access and
no font packages installed.

| Family | Source | Licence | Files |
|---|---|---|---|
| Be Vietnam Pro (SIL OFL 1.1) | `google/fonts` → `ofl/bevietnampro/` | `bevietnampro/OFL.txt` | Regular, SemiBold, Bold, ExtraBold, Italic |
| Lora, variable (SIL OFL 1.1) | `google/fonts` → `ofl/lora/` | `lora/OFL.txt` | `Lora-Variable.ttf` (Regular → Bold axis) |

Both families ship full Vietnamese diacritic coverage, including `Đ/đ`, the
stacked `ế/ộ/ữ` vowels and the horned vowels `ơ/ư`. That coverage is why they
were chosen over Noto Sans (which needs a separate Vietnamese build) and why
they are committed rather than downloaded at build time.
