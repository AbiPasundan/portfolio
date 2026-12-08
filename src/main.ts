import { hydrate, mount } from 'svelte'
import './app.css'
import App from './App.svelte'

const target = document.getElementById('app')!
const app =
  target.childNodes.length > 0
    ? hydrate(App, { target })
    : mount(App, { target })

export default app
