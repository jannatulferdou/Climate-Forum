import React from 'react';
import Banner from '../Pages/Home/Banner';
import Posts from '../Pages/Posts/Posts';
import Announcements from '../Pages/Announcements/Announcements';
import OurMission from '../Pages/Home/OurMission';

const HomeLayOuts = () => {
    return (
        <div>
            <Banner></Banner>
            <Posts></Posts>
            <Announcements></Announcements>
            <OurMission></OurMission>
        </div>
    );
};

export default HomeLayOuts;