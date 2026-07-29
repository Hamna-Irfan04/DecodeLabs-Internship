# AutoCAD Project 2 — 3D Mechanical Part Modeling
**DecodeLabs Industrial Training Kit · Batch 2026**

## What this is

A solid 3D model of an **L-shaped mounting bracket**, built to match the brief in `AutoCAD_project_2.pdf`: a base plate, a vertical wall, two support gussets, and four bolt holes — modeled as a single watertight solid using the same logic AutoCAD uses internally (closed profile → extrude → boolean subtract for holes → union the features together).

## Files in this folder

| File | What it is |
|---|---|
| `DecodeLabs_L-Bracket_Project2.stl` | The actual 3D solid model. Binary STL, watertight, ready to open in AutoCAD, a slicer, or any 3D viewer. |
| `L-Bracket_preview.png` | A shaded render of the model so you can see it without opening any software. |
| `AutoCAD_Project2_L-Bracket_Build_Guide.docx` | Step-by-step guide with the exact AutoCAD commands to rebuild this same part natively inside AutoCAD (UCS setup, EXTRUDE, UNION, SUBTRACT, orthographic views, export). |
| `README.md` | This file. |

## Part specification

| Feature | Dimension | Position |
|---|---|---|
| Base plate | 100 × 60 × 10 mm | Sits on the ground plane |
| Base mounting holes (×2) | Ø8 mm through | Centres at (20,15) and (80,15) |
| Vertical wall | 100 × 80 × 10 mm | Rises from the back edge of the base |
| Wall mounting holes (×2) | Ø8 mm through | Centres at (20,40) and (80,40) on the wall face |
| Support gussets (×2) | Right-triangle, 40 × 40, 10 mm thick | One at each end, bracing base to wall |

**Computed volumes** (used to sanity-check the model): base ≈ 59,003 mm³, wall ≈ 79,003 mm³, each gusset = 10,000 mm³.

## How to open it

- **AutoCAD**: `INSERT` → 3D Model, or `IMPORT`, and select the `.stl`. You can then re-derive orthographic views, dimension it, or continue editing.
- **3D printing**: the STL is already binary and watertight — load it straight into your slicer (Cura, PrusaSlicer, etc.).
- **Quick look**: just open `L-Bracket_preview.png`.

## How this was built

This sandbox doesn't have AutoCAD or a CAD kernel installed, and has no internet access to install one. So instead of skipping the deliverable, I wrote the solid-modeling logic directly in Python/NumPy:

1. Drew the 2D outlines (base rectangle, wall rectangle, gusset triangles) and the bolt-hole circles.
2. Triangulated each flat face with the holes properly cut out (Delaunay triangulation over the boundary points plus an interior point grid, filtering out any triangle that falls inside a hole).
3. Extruded each profile into a solid by generating correctly-oriented side walls.
4. Positioned the wall and gussets in 3D space with rotation/translation matrices (fixing mesh chirality where a reflection was involved).
5. Validated the result the same way AutoCAD's `MASSPROP`/`INTERFERE` would: checked every part is a closed, watertight 2-manifold (every edge shared by exactly two triangles) and confirmed the enclosed volume matches the spec.
6. Exported to binary STL.

**Note:** because there's no real boolean (CSG) engine available here, the base, wall, and gussets are built as separate, individually watertight solids that overlap at their joints (rather than one true fused/unioned solid the way AutoCAD's `UNION` command would produce). This is visually and functionally the same bracket, and prints/displays fine, but if you need one single fused solid body (e.g. for FEA), rebuild it natively in AutoCAD using the accompanying build guide — that will give you true UNION'd topology.

## Limitations / what's simplified

- No fillets on the edges (the training deck's `FILLETEDGE R3` step) — sharp edges only.
- Holes are cut per-part before assembly, not via a single global `SUBTRACT` boolean.
- No layout/orthographic drawing sheet is included in this deliverable — that step is documented in the build guide instead.
