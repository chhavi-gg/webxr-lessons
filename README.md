# WebXR Lessons

Eight short lessons that take you from a spinning cube to a VR scene you can walk around, grab things in and keep fast. Every lesson is a real page you can open now, with comments that explain *why*, not only what.

![Eight lessons, from a first scene to keeping it fast](docs/how.jpg)

**[Open the lessons](https://chhavi-gg.github.io/webxr-lessons/)**

![The eight lessons as a gallery](docs/gallery.jpg)

| Before you start | |
| --- | --- |
| **Who it's for** | People who can write a little JavaScript and want to make their first VR scene |
| **Know first** | Some JavaScript. [three.js, Step by Step](https://github.com/chhavi-gg/threejs-step-by-step) first helps |
| **Why it matters** | WebXR runs in the browser, so you can send someone a link and they are in your world |
| **At the end** | A VR scene you can walk around, grab things in and keep fast |
| **Time and cost** | About 1 hour a lesson, free. No headset needed |

## The lessons

| | Lesson | You learn |
|---|---|---|
| 1 | [First 3D scene](#1-your-first-3d-scene) | Scene, camera, light, loop |
| 2 | [Enter VR](#2-step-inside-with-vr) | Sessions and real floor height |
| 3 | [Point and select](#3-point-and-select) | One input event for every device |
| 4 | [Hands](#4-see-your-hands) | 25 joints and detecting a pinch |
| 5 | [Place in AR](#5-place-things-in-your-room) | Finding the real floor |
| 6 | [Grab](#6-grab-and-hold) | Holding things without a jump |
| 7 | [Teleport](#7-move-without-feeling-sick) | Moving comfortably |
| 8 | [Performance](#8-keep-it-fast) | Draw calls and instancing |

---

## 1. Your first 3D scene

[Open](https://chhavi-gg.github.io/webxr-lessons/lessons/01-first-scene.html) · [Code](lessons/01-first-scene.html)

![An orange cube](docs/01-first-scene.jpg)

Every 3D page has the same five parts: a **renderer** that draws, a **scene** that holds things, a **camera** that looks, **meshes** to look at, and **light** to see them by.

**Remember:** 1 unit is 1 metre. It makes no difference here, and all the difference in lesson 2.

**Try:** make the cube the size of a real die. Then the size of a house.

## 2. Step inside with VR

[Open](https://chhavi-gg.github.io/webxr-lessons/lessons/02-enter-vr.html) · [Code](lessons/02-enter-vr.html)

![Pillars of different heights on a grid](docs/02-enter-vr.jpg)

Three changes turn a 3D page into a VR page: enable XR on the renderer, ask for `local-floor` so that `y = 0` is the real floor, and start a session when the user clicks a button.

**Remember:** a session can only start from a real click. Browsers block anything else.

**Try:** add one pillar exactly as tall as you.

## 3. Point and select

[Open](https://chhavi-gg.github.io/webxr-lessons/lessons/03-point-and-select.html) · [Code](lessons/03-point-and-select.html)

![Rows of blue balls](docs/03-point-and-select.jpg)

A trigger pull, a pinch and a screen tap all arrive as the same event: `select`. Write it once and it works everywhere.

**Remember:** show what will be selected *before* it is selected. The balls grow when you aim at them.

**Try:** play a short sound on hover. Then make one ball that can't be selected, and show it.

## 4. See your hands

[Open](https://chhavi-gg.github.io/webxr-lessons/lessons/04-hands.html) · [Code](lessons/04-hands.html)

![A hand made of 25 coloured dots](docs/04-hands.jpg)

A headset describes each hand as 25 joints with a position and a thickness. A pinch is just the thumb tip and the index tip closer than 2 cm.

**Remember:** hands disappear when they leave the cameras' view. Always check that a joint is visible.

**Try:** detect a thumbs-up.

## 5. Place things in your room

[Open](https://chhavi-gg.github.io/webxr-lessons/lessons/05-place-in-ar.html) · [Code](lessons/05-place-in-ar.html)

![Three potted plants on a floor](docs/05-place-in-ar.jpg)

A *hit test* sends a ray from the middle of the screen into the real world and tells you where it meets a surface.

**Remember:** put the origin of your model where it touches the ground, or it will float or sink.

**Try:** add a soft dark circle under each plant. See how much more real it looks.

## 6. Grab and hold

[Open](https://chhavi-gg.github.io/webxr-lessons/lessons/06-grab.html) · [Code](lessons/06-grab.html)

![Four coloured shapes on a table](docs/06-grab.jpg)

Picking something up means making it a child of your hand. `attach` keeps it where it is. `add` makes it jump.

**Remember:** what happens if tracking is lost while someone is holding something? Decide, or it will stay stuck in the air.

**Try:** let a shape snap onto a stand when it's released nearby.

## 7. Move without feeling sick

[Open](https://chhavi-gg.github.io/webxr-lessons/lessons/07-teleport.html) · [Code](lessons/07-teleport.html)

![Pastel blocks spread over a floor](docs/07-teleport.jpg)

You can't move the camera in VR, because it belongs to the headset. You move a **rig** that carries it. The aiming arc is the path of a thrown ball, which is easier to control than a straight beam.

**Remember:** land the user's *head* on the target, not the middle of their room.

**Try:** fade to black for a tenth of a second during the jump. Then block teleporting inside the pillars.

## 8. Keep it fast

[Open](https://chhavi-gg.github.io/webxr-lessons/lessons/08-performance.html) · [Code](lessons/08-performance.html)

![Four thousand small shapes forming a wave, with a performance counter](docs/08-performance.jpg)

The same 4,000 shapes, drawn two ways. As separate objects they need thousands of orders to the graphics chip. As one instanced object they need one. Press the button and watch the counter.

**Remember:** at 72 frames per second you have 13.9 ms for everything, for both eyes.

**Try:** raise `COUNT` until your device struggles. Write that number down.

---

## Run it on your computer

```
git clone https://github.com/chhavi-gg/webxr-lessons.git
cd webxr-lessons
npx serve .
```

Open the address it prints. There is no build step and nothing to install. The first visit needs the internet, because libraries load from a CDN.

Lessons 1 and 2 are complete in one file. From lesson 3, the shared setup moves to [`stage.js`](lessons/stage.js), so the page shows only what is new.

## Testing in VR

- **With a headset:** open the lessons link in its browser.
- **Without one:** install Meta's [Immersive Web Emulator](https://github.com/meta-quest/immersive-web-emulator) in Chrome.
- **Your own copy:** headsets need `https`. GitHub Pages gives you that for free.

## What has been tested

All eight previews in Chrome. Lessons 2, 3, 4, 6, 7 and 8 also start in an emulated Meta Quest 3, and selecting, grabbing and teleporting were checked there. Real hands in lesson 4 and a real floor in lesson 5 can only be tested on a device, and haven't been yet.

## Three ideas to try

- **Easy:** Build a room at the real size of your own bedroom.
- **Medium:** Put three objects in it that make a sound when you grab them.
- **Harder:** Build one short task, such as setting a table, and watch a friend do it without help.

## Where this is used at work

Training teams, museums and schools use browser VR because there is nothing to install on the headset.

## Next step

Practise with [Ten WebXR Projects](https://github.com/chhavi-gg/ten-webxr-projects), and read the [XR Design Guide](https://github.com/chhavi-gg/xr-ux-design-guide) before you test on people. The whole route is in [the AR/VR path](https://github.com/chhavi-gg/xr-developer-roadmap).

## Built with

[three.js](https://threejs.org) (MIT).

## Licence

MIT. See [LICENSE](LICENSE).

Headset photo on the cover: "Oculus Quest II" by Maximilian Prandstaetter, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), from Wikimedia Commons, cropped and placed on white.
