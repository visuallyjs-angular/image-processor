---
documentationVersion: 1
visuallyjsVersion: 2
ready: true
---

# Image Processor in Angular

Visually build image-processing pipelines with drag-and-drop operations for resizing, cropping, rotating, blurring and colour adjustment, configurable processing parameters, automatic pipeline evaluation, live previews of intermediate results and image upload/download.

> **For coding agents.** This guide explains how the starter works and where to make changes. If you already have it running, jump to [Architecture](#architecture).

## Architecture

`App` creates the processor once and binds its rendering and model options to `vjs-surface`. The Angular template provides the palette, controls and preview containers. The processor manages evaluation and image resources outside the component.

## Project structure

- [Root component](src/app/app.ts) defines `App`.
- [Template](src/app/app.html) binds the displayed controls and views.
- [processor.ts](src/processor.ts) — `createProcessor` supplies the runtime that attaches to the surface.

## Initialisation

Install the [dependencies](package.json), including `@visuallyjs/browser-ui-angular`, and run `npm start`. [main.ts](src/main.ts) calls `bootstrapApplication` with `App`. [Global styles](src/styles.css) load through the Angular CLI. Serve the public directory at the site root so the initial dataset resolves.

## Data model

The first edge in the [example pipeline](public/dataset.json) carries an image from the source to another operation.

```json
{
  "source": "1.out:image",
  "target": "3.in:image"
}
```

The operation type identifies a [catalogue](src/catalog.ts) entry. The sample source supplies a URL for a bundled image. Input and output definitions determine the port IDs. A connection names both a node and one of these ports.

## Rendering

The palette groups operations by the prefix of each catalogue ID. [ProcessorNode](src/app/processor-node.ts) extends `BaseNodeComponent` and renders port attributes from the catalogue. Source and display nodes include a canvas, while other nodes have a value preview.

## User interactions

Drag an entry from the palette. `generate` reads its type and calls `nodeData`. The palette selects the new node. When linking it, [canConnect](src/connections.ts) requires an output and a free input with matching data types. It also rejects a connection that would introduce a cycle.

## Custom functionality

`ngAfterViewInit` attaches the processor using the queried surface, host element and document base URI. `ngOnDestroy` invokes the returned cleanup function. [The pipeline](src/pipeline.ts) processes dependencies in order and reuses matching cached results. A connected but unavailable value does not fall back to the local setting.

## Extending the application

Add an operation beside a similar catalogue entry. Choose an existing group prefix, declare compatible ports and implement the computation. Verify the palette entry, connect a sample image and inspect the downstream canvas. Compare pixels separately from checking graph structure.

## Related documentation

See [Building a rich content app](https://visuallyjs.com/docs/apps/building-an-app?lib=angular) for component setup and [Adding interactivity](https://visuallyjs.com/docs/apps/adding-interactivity?lib=angular) for event handling.
