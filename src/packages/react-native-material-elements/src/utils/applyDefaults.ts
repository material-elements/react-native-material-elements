type Defaulted<T, D> = Omit<T, keyof D> & Required<Pick<T, keyof D & keyof T>>;

/**
 * Fills the props that are `undefined` with the given defaults, mirroring destructuring default values.
 */
export const applyDefaults = <T extends object, D extends Partial<T>>(props: T, defaults: D): Defaulted<T, D> => {
  const resolved = { ...props } as Record<string, unknown>;
  (Object.keys(defaults) as (keyof D & string)[]).forEach(key => {
    if (resolved[key] === undefined) {
      resolved[key] = defaults[key];
    }
  });
  return resolved as Defaulted<T, D>;
};
