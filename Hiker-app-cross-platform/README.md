# M-Hike – React Native coursework prototype

A private, on-device hike planner built with React Native CLI, TypeScript, React Navigation and SQLite. This project is the cross-platform implementation of coursework requirements **e** and **f**, visually based on the native Android project at `C:\Lecture\Hiking` (which remains unchanged).

## Prerequisites

- Node.js 20 or newer (Node 22 LTS is recommended)
- npm or Corepack/Yarn
- JDK 17
- Android Studio with an Android SDK and emulator
- macOS with Xcode and CocoaPods for iOS builds

## Install and run

```bash
npm install
npm run android
```

Start an emulator before the Android command. If using Yarn, run `corepack yarn install` and `corepack yarn android`.

For iOS (macOS only):

```bash
npm install
cd ios && bundle exec pod install && cd ..
npm run ios
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm test
```

### Starting Metro on Windows

Use the clean-start helper when reopening Visual Studio Code. It safely stops an old Metro
process on port 8081 before starting a new one:

```powershell
corepack yarn start:clean
```

In a second terminal, connect the emulator and run Android without starting another Metro:

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" reverse tcp:8081 tcp:8081
corepack yarn react-native run-android --active-arch-only --no-packager
```

To stop Metro manually:

```powershell
corepack yarn metro:stop
```

### Running without Metro (recommended for demonstrations)

If the debug app stays black, repeatedly disconnects with Metro codes `1001`/`1006`, or waits
on `Loading from 10.0.2.2:8081`, run the release variant. Its JavaScript bundle is embedded in
the APK, so it does not depend on Metro, port 8081, DevTools, or `adb reverse`:

```powershell
corepack yarn metro:stop
corepack yarn android:release
```

The first release build is slow because Gradle compiles optimized Hermes and native libraries.
Later builds reuse the Gradle/CMake cache. Use the debug workflow during development when Fast
Refresh is needed, and use the release workflow for a reliable coursework demonstration.

## Project structure

- `src/components`: buttons, fields, cards, feedback and empty state
- `src/database`: SQLite schema, migration, mapping and parameterised CRUD
- `src/models`: strict hike domain/form types
- `src/navigation`: typed stack and five-tab navigation
- `src/screens`: Home, Hikes, Map/Search placeholders, Settings, form, confirmation and details
- `src/theme`: shared palette, spacing, radii and shadows
- `src/types`: navigation parameter types
- `src/utils`: validation and date/value formatting
- `__tests__`: validation and database-row mapping unit tests

## Database design

The local `mhike.db` database uses `PRAGMA user_version` for migrations. Version 1 creates:

```sql
CREATE TABLE hikes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  date TEXT NOT NULL,
  parkingAvailable INTEGER NOT NULL,
  length REAL NOT NULL,
  difficulty TEXT NOT NULL,
  description TEXT,
  weatherForecast TEXT,
  estimatedDuration TEXT
);
```

All values are bound through `?` parameters. The repository exposes asynchronous initialize, insert, list, get-by-ID, update, delete-one, delete-all, reset and count operations.

## Coursework e–f compliance

- [x] All required and creative hike fields
- [x] Whitespace-aware field validation and positive numeric length validation
- [x] Native date picker, parking switch and difficulty picker
- [x] Review step with edit, confirm/save and cancel; nothing saves early
- [x] SQLite persistence and versioned initialization
- [x] Typed asynchronous parameterised CRUD
- [x] FlatList cards with stable keys, view/edit/delete and empty/loading states
- [x] Reused form for edits; updates the original row after confirmation
- [x] Destructive confirmations and immediate UI feedback
- [x] SQLite-backed home count refreshed on focus
- [x] Five-tab navigation; Map and Search are scoped placeholders
- [x] Safe-area, keyboard, small-screen scroll and accessibility considerations

## Demonstration files

Discuss `src/database/hikeRepository.ts`, `src/database/migrations.ts`, `src/models/Hike.ts`, `src/utils/validation.ts`, `src/screens/HikeFormScreen.tsx`, `src/screens/ConfirmHikeScreen.tsx`, `src/screens/HikeListScreen.tsx`, `src/screens/HikeDetailsScreen.tsx`, and `src/navigation/AppNavigator.tsx`.

## Known limitations

- Map and Search are intentionally designed placeholders outside e–f.
- The Settings dark-mode control is only a clearly labelled preview; the coursework palette remains fixed.
- Database integration is verified through native build/manual flows; pure Jest tests cover validation and row mapping because the SQLite JSI module requires a device runtime.
- iOS configuration is maintained by React Native autolinking but can only be compiled on macOS with Xcode.

## External libraries and references

- [React Native](https://reactnative.dev/) – cross-platform runtime (MIT)
- [React Navigation](https://reactnavigation.org/) – stack/tab navigation (MIT)
- [OP-SQLite](https://github.com/OP-Engineering/op-sqlite) – maintained on-device SQLite binding (MIT)
- [React Native DateTimePicker](https://github.com/react-native-datetimepicker/datetimepicker) and [Picker](https://github.com/react-native-picker/picker) – native form controls (MIT)

No Java source was copied. UI structure and behavior were reimplemented with React Native patterns from the supplied native reference.
