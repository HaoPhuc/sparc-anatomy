# SPARC anatomy

An interactive 3D study model of SPARC, the compact high-field tokamak of Commonwealth Fusion Systems in Devens, Massachusetts, designed together with MIT.

Open **index.html** in a browser with WebGL. No install, build step, account or server is needed. Keep `vendor/`, the CSS files, `data.js` and `machine.js` beside it. **SPARC.html** is the same viewer in one portable file.

**Reference only.** Positions come from a published cross-section. Shapes that are not public are drawn as schematic and say so on their sheets. Do not use this model for engineering, installation or operation.

## What is drawn

One state of the machine: design version **V2**, published in 2020 in the Journal of Plasma Physics. A value from another year says which year it belongs to.

SPARC was still in assembly on 2 November 2026, the newest dated status opened. **No source opened here reports a plasma in it.** Field, size and current are design values. Fusion power and gain are projections. The only measured results on the page belong to test coils and to other machines.

The model has 16 parts: plasma, two divertors, first wall, outer limiters, vertical stability coils and plates, 18 toroidal field coils, central solenoid, poloidal field coils, divertor coils, error field correction coils, vacuum vessel, neutron shielding, ports, cryostat, coil supports and ion cyclotron antennas.

## Look around

The page opens in the **Cutaway**, with sectors 10 to 15 taken out. **Why can SPARC be so small?** compares its plasma with ITER's on one scale and gives the argument in four steps. **Explode** separates the systems and leaves the cryostat out. **Open a field coil** spreads the 16 pancakes of one magnet. **Run guide** follows a planned pulse, then gives the history and the dated status. **Lawson** plots the projected SPARC point beside ITER, which is projected too, and measured points from other machines. **Install** lists the drawn joints with counts from the model, and prints them or saves them as CSV. It is a reference and not a work instruction. Unknown values read "Awaiting owner data". **Documentation** downloads the tagged study reference as HTML. The cube menu changes between Colour, Greyscale, Blueprint and Hologram.

| Action | Mouse, touch or keyboard |
| --- | --- |
| Orbit | Drag, or focus the canvas and press the arrow keys |
| Pan | Right-drag, Shift-drag, or Shift with arrows |
| Zoom | Wheel, pinch, or + and − |
| Frame | Home icon or 0 |
| Find and inspect | / to search. Then I, double-click, or the arrow in the list |
| Hide the cryostat | H, or the eye beside Cutaway |
| Plasma | P in Cutaway |
| Explode and spread | E, then [ or ] |
| Step through pieces | Comma and period |
| Take apart | T |
| Ghost other parts | G |
| Sheets while inspecting | Click a sub-part to open its sheet. S shows or hides all sheets, L tidies them, Z zooms to a sub-part |
| Voice, hand control | V, X |
| Step back | Esc. Backspace returns to the previous inspection |
| Panel width | Drag the divider, or focus it and press Left or Right |
| Share | Copy link. The link keeps the part, step, theme and camera |
| Phone | Scroll down for the record. **Diagram** returns to the view |

In a link, `cut=0` closes the machine. Without it the cutaway is open.

Hand input loads MediaPipe on demand and uses the camera locally. Voice uses the browser speech service, which may send audio off the device. Both need explicit activation.

## Evidence

Every value on the page carries a tag. The full list with links is under **Sources**.

| Tag | Meaning |
| --- | --- |
| Published · S1 to S26 | Read in that source. A value read off a figure says so |
| Derived | Worked out from tagged values, with the arithmetic shown |
| Assumed | Describes this drawing, not the machine |
| Awaiting owner data | No public value was found, so none is given |

Where two sources or two dates disagree, both are listed and nothing is averaged. S26 was read only as an abstract.

- **From figure 2 of the 2020 overview, to about 0.5 cm:** plasma edge and legs, coil shape and radial build, sections and positions of all coils, vessel outline, wall and divertor surfaces, stability plates, front and back of the antennas. The independent review checked these by eye to 1 to 2 cm.
- **Published in numbers:** 18 field coils with 16 pancakes, coil size, 18 midplane ports 55 cm wide, 12 antennas in 6 ports, 3 rows of 6 error field coils, diameter of the cryostat base.
- **Schematic:** width of the field coils around the ring, case walls, port heights and lengths, angled ports, all bolts and gaskets, tile split, carriers, limiter count, antenna interior, shielding blocks, coil seats, posts, and the cryostat wall and lid.
- Sector 1 is drawn on the +X axis and sectors increase counterclockwise. The numbers belong to this drawing.

## Open data gaps

- Vessel wall thickness, steel grade as built and shielding materials
- Size of the cryostat wall and lid. The V2 ring coils are wider than the published base
- Height of the midplane ports, size and tilt of the angled ports, and which system uses which port
- Turns of the solenoid, ring, divertor and stability coils
- Number of outer limiters, tile layout and tile mounts
- Supports of all coils
- Shape of the final divertor and of the runaway electron coil
- Weight of a field coil: 18,025 kg in the 2021 design, "24 tons" for the first one delivered
- Peak field on the coil: one 2023 paper gives 23 T in a table and about 22 T in the text, a 2024 paper gives 25 T
- Plasma volume against ITER: about 2% in the 2020 paper, 1 ÷ 35 in the 2023 paper
- Fusion gain: 11 with the simple method, 9 with the detailed one. Both are projections
- Fasteners, torque, seals and procedures

## Checks

Node 22, Chrome or Edge, and Python with Pillow for the hub images. Run one browser suite at a time. `CHECK_FLAGS=--use-angle=d3d11` makes them use the graphics card on Windows.

```
node checks/check-data.mjs data.js --cite-file index.html --cite-file data.js --release
node checks/check.mjs . checks/smoke.json out/smoke
node checks/check.mjs . checks/parity.json out/parity
node checks/gate/matrix.mjs --themes lab,greyscale,blueprint,dark --states checks/states.json --drawn-elsewhere plasma --numbered-ok > out/gate.json
node checks/check.mjs . out/gate.json out/gate
node checks/pack.mjs
node checks/check.mjs . checks/offline.json out/offline
node hub/render.mjs
```

<!-- fusion-anatomy-machines:start -->
## All Fusion Anatomy machines

This repository is one machine in the [Fusion Anatomy Hub](https://github.com/HaoPhuc/fusion-anatomy-hub). Shared viewer code lives in [fusion-anatomy-frame](https://github.com/HaoPhuc/fusion-anatomy-frame), and the build skill is [fusion-machine-anatomy](https://github.com/HaoPhuc/fusion-machine-anatomy).

- [C-2W](https://github.com/HaoPhuc/c-2w-anatomy)
- [DIII-D](https://github.com/HaoPhuc/diii-d-anatomy)
- [EU-DEMO](https://github.com/HaoPhuc/eu-demo-anatomy)
- [FuZE](https://github.com/HaoPhuc/fuze-anatomy)
- [GDT](https://github.com/HaoPhuc/gdt-anatomy)
- [ITER](https://github.com/HaoPhuc/iter-anatomy)
- [JET](https://github.com/HaoPhuc/jet-anatomy)
- [JT-60SA](https://github.com/HaoPhuc/jt-60sa-anatomy)
- [LHD](https://github.com/HaoPhuc/lhd-anatomy)
- [Magnum-PSI](https://github.com/HaoPhuc/magnum-psi-anatomy)
- [MAST Upgrade](https://github.com/HaoPhuc/mast-u-anatomy)
- [MinimaK SPM1](https://github.com/HaoPhuc/minimak-spm1-anatomy)
- [NIF](https://github.com/HaoPhuc/nif-anatomy)
- [OMEGA](https://github.com/HaoPhuc/omega-anatomy)
- [Polaris](https://github.com/HaoPhuc/polaris-anatomy)
- [RFX-mod](https://github.com/HaoPhuc/rfx-mod-anatomy)
- **[SPARC](https://github.com/HaoPhuc/sparc-anatomy) (this repository)**
- [SSPX](https://github.com/HaoPhuc/sspx-anatomy)
- [STEP](https://github.com/HaoPhuc/step-anatomy)
- [Wendelstein 7-X](https://github.com/HaoPhuc/wendelstein-7x-anatomy)
- [WEST](https://github.com/HaoPhuc/west-tokamak-anatomy)
- [Z Machine](https://github.com/HaoPhuc/z-machine-anatomy)
- [ZETA](https://github.com/HaoPhuc/zeta-anatomy)

<!-- fusion-anatomy-machines:end -->
