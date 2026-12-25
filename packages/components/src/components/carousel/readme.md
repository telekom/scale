# scale-carousel



<!-- Auto Generated Below -->


## Overview

Carousel shows a set of slides one at a time, with arrows and indicators to change the slide.
The component is a work in progress (it logs a WIP note in the console). Do not use it in production.
Put one wrapper element (without `slot` attribute) in the carousel. Each child of the wrapper becomes one slide.
The carousel copies the slide HTML when it loads; later changes and event listeners on the slides are lost.

## Properties

| Property            | Attribute             | Description                                                                                                                     | Type      | Default            |
| ------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------ |
| `ariaLabelNext`     | `aria-label-next`     | (optional) Accessible label of the button that shows the next slide                                                             | `string`  | `'Next slide'`     |
| `ariaLabelPrevious` | `aria-label-previous` | (optional) Accessible label of the button that shows the previous slide                                                         | `string`  | `'Previous slide'` |
| `ariaLabelSlide`    | `aria-label-slide`    | (optional) Accessible label of the slide indicator buttons, `$index` is replaced with the slide number                          | `string`  | `'Slide $index'`   |
| `styles`            | `styles`              | (optional) Injected CSS styles                                                                                                  | `string`  | `undefined`        |
| `vertical`          | `vertical`            | (optional) If `true`, the slides move vertically and the indicators show on the right side. The arrows are hidden in this mode. | `boolean` | `false`            |


## Slots

| Slot            | Description                                                   |
| --------------- | ------------------------------------------------------------- |
| `"arrow-left"`  | Content of the "previous slide" control, for example an icon. |
| `"arrow-right"` | Content of the "next slide" control, for example an icon.     |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
