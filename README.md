# Bootbox - Bootstrap powered alert, confirm and flexible dialog boxes

FORKED Version using Vanilla Javascript instead of jQuery

[![NPM Version](http://img.shields.io/npm/v/@w8tcha/bootbox.svg?style=flat)](https://npmjs.org/package/@w8tcha/bootbox)
[![Coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fw8tcha%2Fbootbox%2Fbadges%2Fcoverage.json)](https://github.com/w8tcha/bootbox/actions/workflows/tests.yml)
[![NPM Downloads](http://img.shields.io/npm/dm/@w8tcha/bootbox.svg?style=flat)](https://npmjs.org/package/@w8tcha/bootbox)

Please see https://w8tcha.github.io/bootbox/ for full usage instructions, or head over to http://paynedigital.com/bootbox for
the original writeup about the project.

## Contributing

Please see the [CONTRIBUTING](https://github.com/bootboxjs/bootbox/blob/master/CONTRIBUTING.md) file for guidelines.

## Running Tests

Tests are run using [Vitest](https://vitest.dev).  To run the tests yourself, simply run 

```
npm run test
```

To also generate a code coverage report (written to `tests/coverage`), run

```
npm run test:coverage
```

Tests are run directly against the TypeScript sources in the `/src` directory, so no build is needed first. To compile the files in the `/dist` directory using `Vite`, run

```
npm run build
```

When submitting pull requests, ensure your tests pass. **Pull-requests with failing tests will be rejected.** See the
[CONTRIBUTING](https://github.com/bootboxjs/bootbox/blob/master/CONTRIBUTING.md) file for more information.

## 6.0.5 (Latest Release)

- Updates prompt input validation to apply `was-validated` class to form when **OK** button is clicked
- Updates prompt input to trigger form submit when "enter" key is pressed

For a full list of releases and changes please see [the changelog](https://github.com/bootboxjs/bootbox/blob/master/CHANGELOG.md).

## License

(The MIT License)

Copyright (C) by Nick Payne <nick@kurai.co.uk>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE
