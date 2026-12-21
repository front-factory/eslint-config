# Changelog

All notable changes to this project will be documented in this file. See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.1.0](https://github.com/front-factory/eslint-config/compare/v4.0.0...v4.1.0) (2026-12-21)

### Features

* allow loose equality against null ([a4825d4](https://github.com/front-factory/eslint-config/commit/a4825d4675ee7a51a776654aca04b4101407e8e7))

## [4.0.0](https://github.com/front-factory/eslint-config/compare/v3.0.0...v4.0.0) (2026-12-20)

### ⚠ BREAKING CHANGES

* the package exports a frontFactory() function: use
  `extends: [frontFactory()]` instead of the default config array. New style rules
  (spacing, quoting, end of file, one item per line, blank lines around multiline
  statements) report errors on code that passed before. To lint TypeScript, install
  `typescript` and `typescript-eslint`.

### Features

* complete the code style, add best practices and ignore build folders ([4c7d73d](https://github.com/front-factory/eslint-config/commit/4c7d73dc6c8271f9945ca45a2e78fad109428772))
* lint JavaScript, TypeScript and Vue with a single frontFactory() config ([cf0af45](https://github.com/front-factory/eslint-config/commit/cf0af45e509e297449e51f993d9a077213eb42b3))
* **vue:** require spaces inside object braces in templates ([58127a2](https://github.com/front-factory/eslint-config/commit/58127a24fb16e474389604f4d11a118698a10a07))

### Bug Fixes

* **deps:** apply npm audit fix ([5d2fb96](https://github.com/front-factory/eslint-config/commit/5d2fb965834f4a763fb56c55cf4b36ed4d4d4ee2))

### Dependencies

* **deps:** bump globals to 17.15.0 ([2e9c3a4](https://github.com/front-factory/eslint-config/commit/2e9c3a4a8206d87c1742f0ae238ff4ebb77dfa6a))

## [3.0.0](https://github.com/front-factory/eslint-config/compare/v2.5.0...v3.0.0) (2026-09-16)

### ⚠ BREAKING CHANGES

* **config:** eslint 9 is EOL. Consumers must upgrade to eslint 10 to use this config.

  Also bumps eslint and @eslint/js dev/dependencies to their v10 releases.

### Features

* **config:** require eslint >=10 as a peer dependency ([6ed11b1](https://github.com/front-factory/eslint-config/commit/6ed11b11dea47727ab702b15e2b8becbd9606a24))

### Bug Fixes

* **config:** declare globals and @eslint/js as direct dependencies ([737f213](https://github.com/front-factory/eslint-config/commit/737f213c89bbfc386c4092999742b6ee60428e6f))
* **config:** name config object following pluginName/purpose convention ([4ee9780](https://github.com/front-factory/eslint-config/commit/4ee9780397ccefd7ff5554e8ee891e40be6a5909))
* **config:** tighten node engines and drop plugin-only keywords ([ee081f3](https://github.com/front-factory/eslint-config/commit/ee081f3d227fcf16b02476928606d5a351f53162))
* **deps:** force conventional-changelog-writer to v9 to fix release CI ([5c7f296](https://github.com/front-factory/eslint-config/commit/5c7f2965308c10d7e2afb93fdcbe073daba6873d))
* **deps:** remove stale conventional-changelog-conventionalcommits override ([04bcfcb](https://github.com/front-factory/eslint-config/commit/04bcfcb309ecb56b1ff5f50544a8ae7092130f8c))

### Dependencies

* **deps:** bump globals from 14.0.0 to 17.12.0 ([ba21f9c](https://github.com/front-factory/eslint-config/commit/ba21f9c64d0f6882bb59a205298e83db46e37d5e))

## [2.5.0](https://github.com/front-factory/eslint-config/compare/v2.4.2...v2.5.0) (2026-09-15)

### Features

* **config:** add name to config object ([cd2c82c](https://github.com/front-factory/eslint-config/commit/cd2c82c15723a940b49e5236b7bb99b5a4942f27))
* **rules:** extend eslint recommended and add languageOptions ([08895e6](https://github.com/front-factory/eslint-config/commit/08895e62c2ba5c06b61867b650afd54eb748758b))

### Bug Fixes

* **config:** lower node engines requirement to >=22 ([8d43e68](https://github.com/front-factory/eslint-config/commit/8d43e68549c4cba59a9ae05f803161dc236e0ce0))

## [2.4.2](https://github.com/front-factory/eslint-config/compare/v2.4.1...v2.4.2) (2026-05-10)

### Bug Fixes

* **rules:** update `array-bracket-newline` ([6d02653](https://github.com/front-factory/eslint-config/commit/6d026532dbcc47d6e0d6fdb9aee1d70f487dbfba))

## [2.4.1](https://github.com/front-factory/eslint-config/compare/v2.4.0...v2.4.1) (2026-04-24)

### Bug Fixes

* **rules:** update `array-bracket-newline` ([60ad363](https://github.com/front-factory/eslint-config/commit/60ad363b0bdb75ba1faf0f4c5562a1b22201e0e8))

## [2.4.0](https://github.com/front-factory/eslint-config/compare/v2.3.0...v2.4.0) (2026-04-24)

### Features

* **rules:** update `array-bracket-newline` ([f267dbe](https://github.com/front-factory/eslint-config/commit/f267dbe0fc5bde2b766ee037e7b87f65757bfa48))

## [2.3.0](https://github.com/front-factory/eslint-config/compare/v2.2.0...v2.3.0) (2026-04-17)

### Features

* **rules:** update `padding-line-between-statements` ([13793dd](https://github.com/front-factory/eslint-config/commit/13793ddcc9865b2a3547f12711c714156a5ed4f9))

## [2.2.0](https://github.com/front-factory/eslint-config/compare/v2.1.0...v2.2.0) (2026-04-16)

### Features

* **rules:** add `no-multiple-empty-lines` ([a5baa75](https://github.com/front-factory/eslint-config/commit/a5baa75e4532b326ca70af9c2085d88a01229016))

## [2.1.0](https://github.com/front-factory/eslint-config/compare/v2.0.0...v2.1.0) (2026-03-29)

### Features

* **deps:** bump to `@stylistic/eslint-plugin` 5.10.0 ([156d422](https://github.com/front-factory/eslint-config/commit/156d4220808898a9ea8faaedb4342e6055b93bc9))
* **rules:** update `padding-line-between-statements` ([9028952](https://github.com/front-factory/eslint-config/commit/9028952e898ab7e6f0346d805fe9426311002ef3))

## [2.0.0](https://github.com/front-factory/eslint-config/compare/v1.3.1...v2.0.0) (2026-03-28)

### ⚠ BREAKING CHANGES

* **deps:** bump to `@eslint/js` 10.0.1

* **deps:** bump to `@eslint/js` 10.0.1 ([c03e590](https://github.com/front-factory/eslint-config/commit/c03e59023283559cbc5c8f7b94068b4a9b2d0e96))

### Features

* **deps:** bump to `@stylistic/eslint-plugin` 5.9.0 ([4eeca21](https://github.com/front-factory/eslint-config/commit/4eeca217d55eb6d4a5e4d375fae957ea01596436))
* **rules:** add `padding-line-between-statements` ([8965149](https://github.com/front-factory/eslint-config/commit/8965149f318f136d06b49d7639cdee1b320e468a))

## [1.3.1](https://github.com/front-factory/eslint-config/compare/v1.3.0...v1.3.1) (2025-12-17)

### Bug Fixes

* **deps:** bump to `@eslint/js` 9.39.2 ([e00e376](https://github.com/front-factory/eslint-config/commit/e00e376c66359e7519aeba1b88c7c50fac91e871))
* **deps:** bump to `@stylistic/eslint-plugin` 5.6.1 ([9e5be0e](https://github.com/front-factory/eslint-config/commit/9e5be0e37ab988e21f3cd65c93787171503d323e))

## [1.3.0](https://github.com/front-factory/eslint-config/compare/v1.2.0...v1.3.0) (2025-09-16)

### Features

* **deps:** bump to `@stylistic/eslint-plugin` 5.2.3 ([3597ff3](https://github.com/front-factory/eslint-config/commit/3597ff3dae448dcc9c8ddca0f92344772e9f8707))

## [1.2.0](https://github.com/front-factory/eslint-config/compare/v1.1.2...v1.2.0) (2025-03-03)

### Features

* **rules:** add `comma-dangle` ([a5495c0](https://github.com/front-factory/eslint-config/commit/a5495c03d23455334241fe55cceb14276f87a78b))
* **rules:** add `object-curly-spacing` ([e445c17](https://github.com/front-factory/eslint-config/commit/e445c17e77e3de7081d1b8d0e34fd64bf5a1a1c5))
* **rules:** update `object-curly-newline` ([59d69af](https://github.com/front-factory/eslint-config/commit/59d69afa5042cfe0ee9822b262ca3b3726a0eb91))

### Build System

* **deps:** bump to `@eslint/js` 9.16.0 ([b459ec6](https://github.com/front-factory/eslint-config/commit/b459ec6fe133db2ce1f0ce39ab94dab98e1bd912))
* **deps:** bump to `@eslint/js` 9.21.0 ([3ba9467](https://github.com/front-factory/eslint-config/commit/3ba94676f759a51d5f4f2f4dc26034bdec126940))

## [1.1.2](https://github.com/front-factory/eslint-config/compare/v1.1.1...v1.1.2) (2024-11-29)

### Bug Fixes

* missing `exports` ([c2007e2](https://github.com/front-factory/eslint-config/commit/c2007e25ade1cb319ae7b233b28bbfb448f27f70))

## [1.1.1](https://github.com/front-factory/eslint-config/compare/v1.1.0...v1.1.1) (2024-11-27)

### Bug Fixes

* update `package-lock.json` ([256e75f](https://github.com/front-factory/eslint-config/commit/256e75f01df0aea334d96100bad2712bd7bed1db))

## [1.1.0](https://github.com/front-factory/eslint-config/compare/v1.0.0...v1.1.0) (2024-11-26)

### Features

* **rules:** add `object-curly-newline` and `object-property-newline` ([8491c08](https://github.com/front-factory/eslint-config/commit/8491c084405dc92539f5844f3b6744265345c20f))

## 1.0.0 (2024-11-26)

### Features

* add rules ([a5b0b67](https://github.com/front-factory/eslint-config/commit/a5b0b67ec46a37a394f083a334cfccf8c09cbc0c))
