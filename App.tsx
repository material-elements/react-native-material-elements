import React from 'react';
import { GalleryApp } from './gallery/GalleryApp';

/** The app is the component gallery: every component on its own screen. It is also the target of the Detox e2e tests. */
function App(): React.JSX.Element {
  return <GalleryApp />;
}

export default App;
