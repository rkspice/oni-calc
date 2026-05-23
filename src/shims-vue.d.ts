// TypeScript does not natively understand .vue single-file components.
// This shim tells tsc that imports like `import App from './App.vue' are valid and provide a Vue component type.
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
