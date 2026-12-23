import React from 'react';
import Featured from './components/Home/Featured';
import Showcase from './components/Home/Showcase';
import useEntrance from './useEntrance';
import Faq from './components/Home/Faq';
import GetStarted from './components/Home/GetStarted';
import Footer from './Footer';
import NeedKnow from './components/Home/NeedKnow';

function Home(){
  const ref = useEntrance();

  return (
    <div ref={ref}>
      <Featured></Featured>
      <NeedKnow></NeedKnow>
      <Showcase />
      <Faq />
      <GetStarted />
      <Footer />
    </div>
  )
}

export default Home