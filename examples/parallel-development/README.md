# Planning a second worker

Start from one base revision. Worker A owns chart labels under `ui/chart/`. Worker B owns a compact tile under `ui/tile/`. They may read the same model.

Both discover a needed edit to `strings.json`. Keep that file out of both write sets. Let one follow-up owner make the shared edit after both text lists settle. Queue hardware tests one at a time while the other worker runs independent checks. If the change affects layout, review the integrated screens again.

The [conflict fixture](conflict.json) models an unsafe assignment. The validator should flag a directory and its nested file even though their strings differ.
