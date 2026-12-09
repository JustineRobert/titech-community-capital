# Runtime compatibility

The repository pins `.nvmrc` and `.node-version` to Node `24.15.0` and declares Node `>=24.15.0`, npm `>=11.0.0` in all three package manifests and their v3 lockfiles. The observed environment was Node `22.16.0`, npm `10.9.2`; the supported runtime gate correctly returns BLOCKED.

No runtime downgrade was made. No npm dependency installation was attempted under the unsupported runtime. Repeat installation and testing from a supported Node/npm environment using the committed lockfiles and the repository's guarded installer.

The root/backend/frontend lockfiles are present and their root package names and engines match their manifests. This is a static lockfile-contract result, not evidence that installation succeeds or that all packages are compatible with the current deployed environment.
