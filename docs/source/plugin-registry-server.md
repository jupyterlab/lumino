# Running the plugin registry on the server

Lumino's [`PluginRegistry`](https://github.com/jupyterlab/lumino/blob/main/packages/coreutils/src/plugins.ts), the plugin system behind JupyterLab, lives in `@lumino/coreutils` and has no DOM dependency, so it runs in Node as-is. You don't need `@lumino/application` or `@lumino/widgets` to use it.

The `example-plugin-registry-server` example (in the repo's `examples/` directory) shows this with two plugins that the registry wires together through a shared service token, without importing each other:

- `hello` _provides_ an `IGreeting` service.
- `greeter` _requires_ `IGreeting` and uses it.

## The shared token

A `Token` identifies the service. The provider and the consumer both refer to this token; neither imports the other.

```{literalinclude} ../../examples/example-plugin-registry-server/src/tokens.ts
:language: typescript
:start-after: Modified BSD License.
```

## Providing and requiring a service

The `hello` plugin lists the token in `provides` and returns the service from `activate`:

```{literalinclude} ../../examples/example-plugin-registry-server/src/hello.ts
:language: typescript
:start-after: Modified BSD License.
```

The `greeter` plugin lists the token in `requires`; the registry passes the resolved service as an argument to `activate`:

```{literalinclude} ../../examples/example-plugin-registry-server/src/greeter.ts
:language: typescript
:start-after: Modified BSD License.
```

## Things to watch for

### Tokens match by identity

The registry finds a service by its `Token` object, not by the token's name. If the provider and the consumer end up with two copies of the module that defines the token, for example because two versions of the package that exports it are installed, they hold two different tokens. A plugin that lists the token in `requires` then fails to activate with `No provider for: <name>.`, and one that lists it in `optional` receives `null`. Keep a single copy of each package that defines tokens: depend on one version, and check for duplicates with `npm ls <package>` or `yarn why <package>`.

### The order of `activate` arguments

`activate` receives the application first, then one argument per token in `requires`, then one per token in `optional`, in the order of those lists; an optional service with no provider is `null`. The registry passes them by position, so a parameter list in a different order still runs and gets the wrong services. The [`plugin-activation-args`](https://eslint-plugin.readthedocs.io/en/latest/rules/plugin-activation-args/) rule of `@jupyter/eslint-plugin` checks this order, but only for plugins typed as JupyterLab's `JupyterFrontEndPlugin` or `ServiceManagerPlugin`, not for plain `IPlugin` objects like the ones on this page.

## Running it

Register the plugins and activate them:

```{literalinclude} ../../examples/example-plugin-registry-server/src/index.ts
:language: typescript
:start-after: Modified BSD License.
```

From the root of the repository, build the packages and then the example:

```bash
yarn install
yarn run build
yarn workspace @lumino/example-plugin-registry-server build
yarn workspace @lumino/example-plugin-registry-server start
```

```text
[hello] providing IGreeting
[greeter] Hello! (from the hello plugin)
```

The `[greeter]` line is produced by the consumer plugin calling the service the provider returned. The two are connected only through the shared `IGreeting` token, never by importing each other.
