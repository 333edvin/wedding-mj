// src/app/page.js

import BrushReveal from "./component/BrushReveal";
import Img from '../public/images/firstImg.jpeg'
import InkSpreadReveal from "./component/InkSpreadReveal";

export default function Home() {
  return (
    <main style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      backgroundColor: '#f5f5f5' 
    }}>
      {/* <BrushReveal 
      /> */}
      <InkSpreadReveal/>
    </main>
  );
}