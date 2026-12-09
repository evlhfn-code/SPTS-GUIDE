# Diagrams

Static SVG copies of the guide's five diagrams. The source of each one is the Mermaid code block
in its chapter, which GitHub and Obsidian draw directly. These files are for the HTML edition,
for Markdown viewers that cannot draw Mermaid, and for print.

| File | Chapter | Shows |
|---|---|---|
| [progression-stages.svg](progression-stages.svg) | [Part IV — Progression walkthrough](../../chapters/04-progression-walkthrough.md) | The route from joining to the badge, by stage and unlock gate |
| [quest-dependencies.svg](quest-dependencies.svg) | [Part VI — Quests and NPCs](../../chapters/06-quests-and-npcs.md#8-quest-dependencies) | What each of Sath's 30 tiers unlocks |
| [world-layers.svg](world-layers.svg) | [Part VII — World and locations](../../chapters/07-world-and-locations.md#2-schematic-maps) | The city, sea and sky layers and what is next to or above what (not to scale) |
| [combat-ratio-chart.svg](combat-ratio-chart.svg) | [Part VIII — Combat and PvP](../../chapters/08-combat-and-pvp.md#4-ratio-decision-chart) | Which attack works at which stat ratio |
| [economy-flow.svg](economy-flow.svg) | [Part X — Items and economy](../../chapters/10-items-and-economy.md#1-economy-at-a-glance) | Where tokens, Shards and Robux come from and what they buy |

The world map in [`../maps/world-schematic.svg`](../maps/world-schematic.svg) was drawn by hand
from the same written descriptions. It is also not to scale.

## Updating a diagram

1. Edit the Mermaid block in the chapter.
2. Run `python3 tools/render_diagrams.py` from the guide folder. It needs
   [mermaid-cli](https://github.com/mermaid-js/mermaid-cli).
3. Run `python3 tools/build_guide.py` to refresh the HTML edition.

The diagrams use only information already in the chapters. Their labels follow the chapters'
confidence labels; see the chapter text for sources.
