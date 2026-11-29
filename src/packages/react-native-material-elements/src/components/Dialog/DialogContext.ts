import { createContext, useContext } from 'react';
import { Design, useDesign } from '../../libraries';

export const DialogDesignContext = createContext<Design | undefined>(undefined);

/** Resolves the design of a dialog part: own prop, then the parent Dialog, then the ThemeProvider. */
export const useDialogDesign = (design?: Design): Design => {
  const dialogDesign = useContext(DialogDesignContext);
  return useDesign(design ?? dialogDesign);
};
