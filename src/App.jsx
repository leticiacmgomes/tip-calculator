import { AppWrapper, Logo } from "./App.styles"

import { Calculator } from "./components/calculator/Calculator"

import logo from './assets/images/logo.svg'

export const App = () => {
  return (
    <AppWrapper>
      <Logo src={logo} alt="Logo escrito splitter" />
      <Calculator />
    </AppWrapper>
  )
}
