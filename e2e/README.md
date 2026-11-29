# E2E tests (Detox)

Every component of the library has its own screen in the **component gallery** (`gallery/`, it is the app that `App.tsx` renders).
The Detox tests in `e2e/specs` run on the real iOS Simulator and Android Emulator, press and drive each component and assert the
live values that the screen displays (`Readout` rows), and save screenshots so the real rendering can be reviewed.

Each spec runs twice, once with the `material` design and once with the `ios` design, so the iOS look on Android is verified on the
emulator as well.

```
gallery/                 the app: list of components, controls (design, theme version, light/dark), one screen per component
  screens/<Component>.tsx
  __test__/<Component>.test.tsx   Jest test of the screen (no simulator needed)
e2e/
  helpers.ts             launch, open a component, scroll, tap, assert a value, screenshot ...
  specs/<id>.e2e.ts      one spec per component (49)
  artifacts/             screenshots and logs of the last runs (git ignored)
.detoxrc.js              devices and build / test configurations
```

## Run the gallery in a simulator (to look at the components)

```bash
yarn start                 # Metro
yarn ios                   # or: yarn android
```

Tap a component, then use the chips at the top to switch the **design** (`material` / `ios`), the **theme version**
(`v1` ... `v5`) and **light / dark**. The values the component produces are shown live on the screen.

## Requirements

- **iOS:** Xcode, an iOS Simulator, CocoaPods and [`applesimutils`](https://github.com/wix/AppleSimulatorUtils)
  (`brew tap wix/brew && brew install applesimutils`).
- **Android:** the Android SDK (`ANDROID_HOME`), JDK 17+ and an emulator. The default is an AVD called **`Detox_API_34`**
  (Pixel 7, Android 14, Google APIs, arm64 / x86_64). Use another one with `DETOX_AVD=<name>`.
  Do not use an Android image with 16 KB memory pages, React Native 0.76 does not support it.
- `yarn install` and, for iOS, `cd ios && pod install` (CocoaPods needs a UTF-8 locale: `export LANG=en_US.UTF-8`).

## Run the e2e tests

The debug builds load the JavaScript from Metro, so start it first in another terminal: `yarn start`.

```bash
# iOS Simulator (iPhone 17, change it with DETOX_IOS_DEVICE="iPhone 16")
yarn e2e:build:ios
yarn e2e:ios

# Android Emulator
yarn e2e:build:android
yarn e2e:android

# a single component
yarn e2e:ios e2e/specs/slider.e2e.ts

# iOS release build (the JavaScript is bundled in the app, no Metro needed)
yarn e2e:build:ios:release
yarn e2e:ios:release
```

Rebuild only when native code changes. JavaScript changes (components, screens, specs) are picked up from Metro.

### Screenshots and videos

Screenshots of every interesting state are saved to `e2e/artifacts/<configuration>/<test name>/*.png`, failed tests also save a
screenshot automatically. Record videos of the runs with `E2E_VIDEO=1 yarn e2e:ios`.

## Writing a spec for a component

1. Add the screen `gallery/screens/<Name>.tsx`. Wrap it in `<GalleryScreen id="<id>" title="<Name>">`, show the component in several
   `<Section>`s and every value it produces with `<Readout label value testID="<id>-...">`.
2. Register it in `gallery/registry.ts`.
3. Add the spec `e2e/specs/<id>.e2e.ts`:

```ts
import { expectText, forEachDesign, scrollAndTap, screenshot } from '../helpers';

forEachDesign('button', 'Button', design => {
  it('counts the presses', async () => {
    await scrollAndTap('button-contained');
    await expectText('button-pressed', '1');
    await screenshot(`button-${design}-pressed`);
  });
});
```

Tips:

- **Endless animations** (spinners, skeleton shimmer, indeterminate progress) keep Detox waiting. Wrap the test body in
  `withoutSynchronization(async () => { ... })`.
- **Timers shorter than about 1.5 s** are also awaited by Detox. A toast that hides itself after 1.5 s is gone before the test can look
  at it, use a longer duration in the screen.
- A **Modal** (Dialog, ActionSheet, Drawer ...) blocks the content behind it, close it before interacting with the screen again.
- Test a screen without a simulator first: `yarn jest gallery/__test__/<Name>.test.tsx`.

## Android setup (already in the repo)

Detox needs the following native configuration, it is already done: the Detox Maven repository in `android/build.gradle`,
`testBuildType`, the instrumentation runner and the `androidTestImplementation` dependencies in `android/app/build.gradle`, and the
instrumentation entry point `android/app/src/androidTest/java/com/reactnativematerialelements/DetoxTest.java`.
