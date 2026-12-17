# When a chart should omit its highest point

Adapted from a real iPhone and Apple Watch collaboration. All times below are synthetic. This is a reconstructed product brief with engineering details removed. It contains no app code.

## Owner → Gemini

I want to glance at a small caffeine chart and know when to expect a peak. What should I see when only yesterday's coffee remains?

## Gemini → Codex

Show meaningful times without suggesting a new peak on a steadily falling curve. Preserve the underlying estimates and the existing refresh budget. The mockup illustrates placement. Its sample clock times are placeholders.

| Scenario | Expected result |
| --- | --- |
| Single morning cup, visible crest | Show the estimated crest at its actual time. |
| A 22:00 cup viewed at 08:00, falling throughout the new cycle | Keep the curve and omit the old peak. |
| A small second cup creates a new rise below an earlier high | Show the relevant new crest. |
| Empty history | No invented timestamp. |

Compare small and large layouts with English and Simplified Chinese labels. Keep engineering decisions with Codex.

## Codex → Gemini

The rendered synthetic morning case shows 09:47. The overnight case has no peak tag. A small second cup has a crest at 16:35. These are fixture-specific observations, not general predictions. Engineering used compiled host renders alongside package tests. A host image cannot establish watch face clipping, system tint or refresh latency.

## Product review

Accept the actual timestamps even when they differ from the illustration. Check crowding and readability separately. A reviewer can say “The label covers the curve at this width.” Choosing the fix belongs to engineering.

## Delivery

The historical change reached internal testing. Hardware checks were still listed separately at handoff. This example grants no permissions. Try changing a verdict in [the exercise](../../docs/index.html) or validate [the sample packet](packet.json).
