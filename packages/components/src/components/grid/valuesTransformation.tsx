import { settableProps, SetProp, BreakpointValue } from './grid.interfaces';

/**
 * Returns the CSS custom properties for the given props as an object,
 * e.g. `{ '--columns-sm': '4', '--columns-md': '8' }`. Use it as the
 * `style` of `<Host>`: Stencil sets each property one by one, so other
 * inline styles on the host stay as they are.
 */
export function createCssVariables(
  setProps: SetProp[]
): Record<string, string> {
  const cssVariables: Record<string, string> = {};
  for (const setProp of setProps) {
    if (!setProp || isBreakpointValuesEmpty(setProp.breakpointValues)) {
      continue;
    }
    const filledArray = fillEmptyBreakpointValues(setProp.breakpointValues);
    for (const { breakpointName, value } of filledArray) {
      cssVariables[`--${setProp.propName}-${breakpointName}`] = value;
    }
  }
  return cssVariables;
}

export function isBreakpointValuesEmpty(values: BreakpointValue[]): boolean {
  let isEmpty = true;
  for (const value of values) {
    if (value.value) {
      isEmpty = false;
      break;
    }
  }
  return isEmpty;
}

export function fillEmptyBreakpointValues(
  values: BreakpointValue[]
): BreakpointValue[] {
  const filledArray = [...values];
  for (let i = 1; i < filledArray.length; i++) {
    if (!filledArray[i].value) {
      filledArray[i].value = filledArray[i - 1].value;
    }
  }

  return filledArray;
}

export function propsToBreakpointValuesArray(
  values: string[]
): BreakpointValue[] {
  return [
    { breakpointName: 'sm', value: values[0] },
    { breakpointName: 'md', value: values[1] },
    { breakpointName: 'lg', value: values[2] },
    { breakpointName: 'xl', value: values[3] },
    { breakpointName: 'xxl', value: values[4] },
  ];
}

export function createBreakpointValuedProp(
  propName: settableProps,
  values: string
): SetProp {
  if (!propName || !values) {
    return;
  }

  return {
    propName,
    breakpointValues: propsToBreakpointValuesArray(values.split(',')),
  };
}
