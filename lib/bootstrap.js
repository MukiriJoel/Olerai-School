// Loads Bootstrap's JS once, in the browser only. Importing it also turns on
// Bootstrap's data attributes (data-bs-toggle, data-bs-target, ...) site-wide.
let bootstrapPromise;

export function loadBootstrap() {
  if (!bootstrapPromise) {
    bootstrapPromise = import("bootstrap/dist/js/bootstrap.bundle.min.js").then((mod) => {
      const bootstrap = mod.default ?? mod;
      window.bootstrap = bootstrap;
      return bootstrap;
    });
  }
  return bootstrapPromise;
}

// Bootstrap 5.0 has no getOrCreateInstance(), so reuse an existing instance or make one.
export function getOrCreate(Component, element, options) {
  return Component.getInstance(element) ?? new Component(element, options);
}
