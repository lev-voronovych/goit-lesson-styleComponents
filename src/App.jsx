import { GlobalStyle } from "./components/GlobalStyle"
import { Button } from "./components/Button"
import { Layout } from "./components/Layout"
import { IconButton } from "./components/IconButton";

// import './App.css'

function App() {


  return (
    <>
      {/* <Layout>
        <Button />
      </Layout> */}

      <IconButton size={'100px'}/>
      <IconButton size={'200px'}/>
      <IconButton size={'300px'}/>
      <GlobalStyle />
    </>
  );
}

export default App
