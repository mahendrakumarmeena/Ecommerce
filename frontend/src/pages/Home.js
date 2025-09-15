import React from 'react'
import CategoryList from '../components/allProduct/CategoryList';
import BannerProducts from '../components/banners/BannerProducts';
import HorizontalCardProduct from '../components/homeCart/HorizontalCardProduct';
import VerticalCardProduct from '../components/homeCart/VerticalCardProduct';
import AllProduct from '../components/allProduct/AllProduct';
import ChooseBanner from './ChooseBanner';


const Home = () => {

  return (
    <div className='bg-white'>
       <CategoryList/>
       <BannerProducts/>

       <HorizontalCardProduct Category={"mobiles"} heading={"Top's Mobiles"}/>
       <HorizontalCardProduct Category={"airpods"} heading={"Most Popular Earphone's"}/>
      
       <VerticalCardProduct Category={"camera"} heading={"Camera's"}/>
       <VerticalCardProduct Category={"mouse"} heading={"Mouse's"}/>
       <AllProduct heading={"Recommended Products"}/>
       <ChooseBanner/>
    </div>
  )
}
export default Home;
