# Pebbles

An animated guide to peg-solitaire solutions for the Classic English board, Octagon, Square, Galaxy, Diamond 7x7, Skull, Arrow, Pyramid, Plus, Cross, French, German, and Asymmetric variations. Each guide shows a complete legal move sequence and its final marble target; the French starting position cannot finish at the geometric center, so its solution ends at the nearest reachable hole.

Open `index.html` directly in a modern browser. No build step or dependencies are required.

Every board has two modes. **Learn** animates the solution step by step, with a numbered list of jumps. **Play** hides the solution so you can try it yourself: tap a marble, then tap a glowing hole to jump, with Undo and New game. Add `/play` to a board link (for example `#german/play`) to open it in Play mode. A sun/moon button in the header switches between light and dark themes and remembers your choice.

Use the top menu to switch between Classic, Octagon, Square, Galaxy, Diamond, Skull, Arrow, Pyramid, Plus, Cross, French, German, and Asymmetric boards. The Home button links to [leomohan.net](https://www.leomohan.net).

The move sequences can be checked with Node.js:

```sh
node --test tests/solution.test.mjs
```
